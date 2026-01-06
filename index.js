const express = require("express")
const app = express();
console.dir(app)
let port = 3000;
app.listen(port, ()=>{
    console.log(`app is  listening on port ${port}`)
})

app.get("/",(req,res)=>{
    res.send("you are in a root node")
})
app.get("/:username/:id",(req,res)=>{
    let {username,id} = req.params;
    res.send(`welcome to the page @${username}`);
})

app.get("/search",(req,res)=>{
    let {q} = req.query
    if (!q) {
        res.send("nothing searched")
    }
    // let {q} = 
    res.send(`<h1>search result for query : ${q} </h1>`)
})
// app.get("/apple",(req,res)=>{
//     res.send("you are in a apple node")
// })
// app.get("/orange",(req,res)=>{
//     res.send("you are in a orange node")
// })
// app.post("/",(req,res)=>{
//     res.send("you send a post request")
// })

// app.use((req,res)=>{
//     console.log("request recived");

//     res.send("this is a basic respone");
// });