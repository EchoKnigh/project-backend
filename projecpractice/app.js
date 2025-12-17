const express= require('express');
const app=express();
const userModel=require("./models/user");
const postModel=require("./models/post");
const cookieParser = require('cookie-parser');
const bcrypt=require('bcrypt');
const jwt=require("jsonwebtoken");

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());


app.get('/',(req,res) =>{
    res.render('index');
});
app.get('/login',(req,res) =>{
    res.render('login');
});

app.post('/post',isLoggedIn, async(req,res) =>{
    let user=await userModel.findOne({email:req.user.email});
    let{content}=req.body;


   let post=await postModel.create({
    user:user._id,
    content
   });

   user.posts.push(post._id);
   await user.save();
   res.redirect("/profile");
});

app.get('/profile',isLoggedIn, async(req,res) =>{
    let user=await userModel.findOne({email:req.user.email}).populate("posts")
    
    res.render('profile',{user});
});

// app.get('/like/:id',isLoggedIn, async(req,res) =>{
//     let post=await postModel.findOne({_id:req.params.id}).populate("user");

//     if(post.likes.indexOf(req.user.userid)===-1){
//         post.likes.push(req.user.userid);
//     }else{
//         post.likes.splice(post.likes.indexOf(req.user.userid),1);
//     }

//     // post.likes.push(req.user.userid);
//     await post.save();
//     res.redirect("/profile");
// });

app.post('/like/:id', isLoggedIn, async (req, res) => {
    let post = await postModel.findById(req.params.id);
    if (!post) return res.json({ success: false });

    const userId = req.user.userid.toString();

    if (post.likes.includes(userId)) {
        post.likes.pull(userId);   // DISLIKE
    } else {
        post.likes.push(userId);   // LIKE
    }

    await post.save();

    res.json({
        success: true,
        likes: post.likes.length,
        liked: post.likes.includes(userId)
    });
});


app.post('/delete/:id', isLoggedIn, async (req, res) => {
    let post = await postModel.findById(req.params.id);
    if (!post) return res.json({ success: false });

    await postModel.findByIdAndDelete(req.params.id);

    // Also remove post reference from user
    await userModel.findByIdAndUpdate(post.user, {
        $pull: { posts: req.params.id }
    });

    res.json({ success: true });
});






app.get('/edit/:id',isLoggedIn, async(req,res) =>{
    let post=await postModel.findOne({_id:req.params.id}).populate("user");

    res.render("edit",{post});
});

app.post('/update/:id',isLoggedIn, async(req,res) =>{
    let post=await postModel.findOneAndUpdate({_id:req.params.id},{content:req.body.content}).populate("user");

    res.redirect("/profile");
});


app.get('/logout',(req,res) =>{
    res.cookie("token","");
    res.redirect('/login');
});


app.post('/register',async (req,res) =>{
    let{email,password,username,name,age}=req.body;
    let user=await userModel.findOne({email})
    if(user) return res.status(500).send("user already registered");

    bcrypt.genSalt(10,(err,salt)=>{
        bcrypt.hash(password,salt,async (err,hash)=>{
            let user= await userModel.create({
                username,
                email,
                age,
                password:hash

            });
            let token=jwt.sign({email:email,userid:user._id},"bhai");
            res.cookie("token",token);
            res.send("registered");
        })
       
    })
});

app.post('/login',async (req,res) =>{
    let{email,password}=req.body;
    let user=await userModel.findOne({email})
    if(!user) return res.status(500).send("something went wrong");

    bcrypt.compare(password,user.password,function(err,result){
        if(result){
             
             let token=jwt.sign({email:email,userid:user._id},"bhai");
            res.cookie("token",token);
            res.status(200).redirect("/profile");
        }
        else res.redirect("/login");
    })
});

function isLoggedIn(req,res,next){
    if(req.cookies.token==="")res.redirect("/login");
    else{
        let data=jwt.verify(req.cookies.token,"bhai")
        req.user=data;
        next();
    }
    
}

// PUBLIC POSTS PAGE WITH LIKE/DISLIKE ONLY
app.get('/allposts', isLoggedIn, async (req, res) => {
    let posts = await postModel.find()
        .populate("user")
        .sort({ date: -1 });

    let user = await userModel.findOne({ email: req.user.email });

    res.render("allposts", { posts, user });
});




app.listen (3000);


