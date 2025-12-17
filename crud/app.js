const express=require('express');
const app=express();

const userModel=require('./usermodel');

app.get('/',(req,res)=>{
    res.send("hii");
})


app.get('/create', async (req,res)=>{
    let createduser = await userModel.create({
        name:"abhi",
        email:"@ravi1234gmail.com",
        username:"abhishek"
    })
    res.send(createduser);
    
})

app.get('/update', async (req,res)=>{
   let updateduser = await userModel.findOneAndUpdate({username:"abhishek"},{name:"abhishek yadav"},{new:true})
    res.send(updateduser);
    
})

app.get('/read', async (req,res)=>{
   let users = await userModel.find();
    res.send(users);
    
})

app.get('/delete', async (req,res)=>{
   let users = await userModel.findOneAndDelete({username:"abhishek"});
    res.send(users);
    
})

app.listen(3001);