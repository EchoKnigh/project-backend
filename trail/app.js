const express = require("express");
const app = express();
const userModel = require("./models/user");
const postModel = require("./models/post.js");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ---------------------- ROUTES ----------------------

app.get("/", (req, res) => {
    res.render("index");
});

app.get("/login", (req, res) => {
    res.render("login");
});

app.get("/logout", (req, res) => {
    res.cookie("token", "");
    res.redirect("/login");
});

// ---------------------- POST CREATE ----------------------

app.post("/post", isLoggedIn, async (req, res) => {
    let user = await userModel.findOne({ email: req.user.email });
    let { content } = req.body;

    let post = await postModel.create({
        user: user._id,
        content
    });

    user.posts.push(post._id);
    await user.save();
    res.redirect("/profile");
});

// ---------------------- PROFILE ----------------------

app.get("/profile", isLoggedIn, async (req, res) => {
    let user = await userModel.findOne({ email: req.user.email }).populate("posts");
    res.render("profile", { user });
});

// ---------------------- LIKE ----------------------

app.get("/like/:id", isLoggedIn, async (req, res) => {
    let post = await postModel.findOne({ _id: req.params.id });

    const index = post.likes.indexOf(req.user.userid);

    if (index === -1) {
        post.likes.push(req.user.userid);
    } else {
        post.likes.splice(index, 1);
    }

    await post.save();
    res.redirect("/profile");
});

// ---------------------- EDIT ----------------------

app.get("/edit/:id", isLoggedIn, async (req, res) => {
    let post = await postModel.findOne({ _id: req.params.id });
    res.render("edit", { post });
});

app.post("/update/:id", isLoggedIn, async (req, res) => {
    await postModel.findOneAndUpdate(
        { _id: req.params.id },
        { content: req.body.content }
    );
    res.redirect("/profile");
});

// ---------------------- REGISTER ----------------------

app.post("/register", async (req, res) => {
    let { email, password, username, name, age } = req.body;
    let user = await userModel.findOne({ email });

    if (user) return res.status(400).send("User already exists");

    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(password, salt, async (err, hash) => {
            let user = await userModel.create({
                username,
                email,
                age,
                name,
                password: hash,
            });

            let token = jwt.sign(
                { email: email, userid: user._id },
                "bhai"
            );

            res.cookie("token", token);
            res.redirect("/profile");
        });
    });
});

// ---------------------- LOGIN ----------------------

app.post("/login", async (req, res) => {
    let { email, password } = req.body;
    let user = await userModel.findOne({ email });

    if (!user) return res.status(500).send("Invalid credentials");

    bcrypt.compare(password, user.password, (err, result) => {
        if (result) {
            let token = jwt.sign(
                { email: email, userid: user._id },
                "bhai"
            );

            res.cookie("token", token);
            res.redirect("/profile");
        } else {
            res.redirect("/login");
        }
    });
});

// ---------------------- AUTH MIDDLEWARE ----------------------

function isLoggedIn(req, res, next) {
    if (!req.cookies.token) return res.redirect("/login");

    try {
        let data = jwt.verify(req.cookies.token, "bhai");
        req.user = data;
        next();
    } catch (err) {
        res.redirect("/login");
    }
}
const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/social")
.then(()=> console.log("DB Connected"))
.catch(err => console.log(err));


app.listen(3000, () => console.log("Server running on port 3000"));
