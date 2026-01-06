const express = require("express")
const app = express()
let port = 8080;
const path = require("path");
// const { json } = require("stream/consumers");
const {v4: uuidv4} = require("uuid");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
// app.use(express.json())

app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"views"));


app.listen(port,()=>{
    console.log(`listening to port ${port}`)
});

let posts = [
    {
        id : uuidv4(),
        username : "apna college",
        content : "Coding means apna college"
    },
    {
        id : uuidv4(),
        username: "om pande",
        content : "discipline is the key to success"
    },
    {
        id : uuidv4(),
        username : "ayush",
        content : "word hard "
    }
];

app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts})
});

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});

app.post("/posts",(req,res)=> {
    let {username , content} = req.body;
    let id = uuidv4()
    posts.push({id, username, content});
    res.redirect("/posts");
    // console.log(req.body)
    // res.send("post request working")
});

app.get("/posts/:id",(req,res)=>{
    let {id}= req.params;
    // console.log(id);
    // res.send("request working");
    let post = posts.find((p)=> id === p.id);
    // console.log(post);
    res.render("show.ejs", {post});
});

app.patch("/posts/:id",(req,res)=>{
    let {id} = req.params;
    let newContent = req.body.content;
    let post = posts.find((p)=> id === p.id);
    post.content = newContent;
    console.log(post);
    res.redirect("/posts");

});

app.get("/posts/:id/edit",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p)=> id === p.id);
    res.render("edit.ejs",{post});
});

app.delete("/posts/:id",(req,res)=>{
    let {id} = req.params;
    posts = posts.filter((p)=> id !== p.id);
    res.redirect("/posts");
    // res.send("delete request") 
});