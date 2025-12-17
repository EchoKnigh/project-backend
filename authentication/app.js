



const express=require('express');
const app=express();
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

//it use for cookie to creat
const cookieParser = require('cookie-parser');

app.use(cookieParser());


app.get("/",function(req,res){
    let token =jwt.sign({email:"abhi@gmail.com"},"secret");
    res.cookie("token",token);
    res.send("done");
    // console.log(token);
})

app.get("/read",function(req,res){
  
    console.log(req.cookies.token);
})


app.get("/read",function(req,res){
    let data=jwt.verify(req.cookies.token,"secret")
    console.log(data);
})

// app.get("/",function(req,res){
//    bcrypt.genSalt(10, function(err, salt) {
   
//     bcrypt.hash("pollution", salt, function(err, hash) {
//       console.log(hash);
//     });
// });
// })

// app.get("/",function(req,res){
//  bcrypt.compare("pollution", "$2b$10$u9Jmn.81XCRiB1s1QKl/DOyUh5Xz.JYu3SpjeyFFL/1iJPae9NiCS", function(err, result) {
//     // result == true
//     console.log(result);
// });
// })



// app.get("/",function(req,res){
//     res.cookie("name","abhishek");
//     res.send("done");
// })
// app.get("/read",function(req,res){
//     console.log(req.cookies);
//     res.send("read page");
// })


app.listen(3000);