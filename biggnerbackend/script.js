// const fs = require('fs');

// fs.renameFile("abhishek.txt",function(err){
//     if(err)console.log("err");
//     else console.log("done");
// })
// fs.copyFile("abhishek.txt","./copy/abhi.txt", function(err){
//    if(err)console.log("err");
//     else console.log("done");
// })

// fs.unlink("abhishek.txt",function(err){
//      if(err)console.error("err");
//     else console.log("done");
// })

// fs.rm("./copy",{recursive: true},function(err){
//      if(err)console.error("err");
//      else console.log("removed");
// })
// const http = require('http');
// const server =http.createServer(function(req,res){
//     res.end("hello world");
// })
// server.listen(3000);
// console.log("hello world");
// import express from 'express'

// const app = express()

// app.get('/', (req, res) => {
//   res.send('Hello World')
// })

// app.listen(3000)

// const express=require('express');
// const app=express();

// app.use(express.json());
// app.use(express.urlencoded({extended:true}));
// // app.use(function(req,res,next){
// //     console.log('middleware chala')
// //     next();
// // });
// // app.use(function(req,res,next){
// //     console.log('middleware chalajjfs,albf')
// //     next();
// // });
// // app.use(function(req,res,next){
// //     console.log('middleware chalaabkjfakl')
// //     next();
// // });
// // app.use(function(req,res,next){
// //     console.log('middleware chala jafgasuf')
// //     next();
// // });
// app.get("/",function(req,res){
//     res.send("champion mera anuj");
// });
// app.get("/about",function(req,res){
//     res.send("champion mera anuj ye tera page hai ");
// });
// app.get("/profile",function(req,res,next){
//     return next(new Error("something went wrong nodemon "))
// });

// app.use((err, req, res, next) => {
//   console.error(err.stack)
//   res.status(500).send('Something broke i dont know what is thcis !')
// })
// //nodemon script.js yahi hai terminal pe dalne se server start hoga //
// app.listen(3000);



