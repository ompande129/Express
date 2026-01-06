const express = require("express");
const app = express();

let port = 8080;
app.listen(port, ()=>{
    console.log(`listening to port ${port}`)
});

app.use(express.urlencoded({extended : true}))
app.use(express.json())

app.get("/register",(req,res)=>{
    let {user , pass} = req.query
    res.send(`welcome to the page ${user}`)
    // console.log(req.query)
    // res.send(req.query)
    // console.log(username)
    // res.send(`${user}`)
})

app.post("/register",(req,res)=>{
    let {user, password} = req.body
    res.send(`welcome to the page ${user}`)
})