const cookieParser = require('cookie-parser');
const express=require('express');
const app=express();
const usermodel=require("./models/user");
const bcrypt=require('bcrypt');
const path=require('path');
const jwt=require('jsonwebtoken');

app.set("view engine",'ejs');
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,'public')));
app.use(cookieParser());

app.get('/',(req,res) =>{
    res.render('\index');
});



app.post('/create', (req,res) =>{
    let{username,email,password,age} = req.body;
    bcrypt.genSalt(10,(err,salt)=>{
        bcrypt.hash(password,salt, async(err,hash)=>{
            console.log(hash);

               let createdUser=await usermodel.create({
            username,
            email,
            password:hash,
            age
            }) 
            let token=jwt.sign({email},"yesssssssss");
            res.cookie("token",token);
           res.send(createdUser);
        }) 
    })
 
});

app.get("/login", async function(req,res){
    res.render('login');
    
})


app.post("/login", async function(req,res){
    let user=await usermodel.findOne({email:req.body.email});
     if(!user) return res.send("something went weong");
    
    bcrypt.compare(req.body.password,user.password,function(err,result){
        if(result) {
            let token=jwt.sign({email:user.email},"yesssssssss");
            res.cookie("token",token);
            res.send("yes you can login");
        }
        else res.send("something went weong ");
    });
})

app.get("/logout",function(req,res){
    res.cookie("token","");
    res.redirect("/");
})
app.listen(3000);