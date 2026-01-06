const express = require("express");
const app = express();
const path = require("path");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

let port = 8080;

app.listen(port, () => {
  console.log("server is listening");
});

app.get("/", (req, res) => {
  res.render("home.ejs");
});

app.get("/dice", (req, res) => {
  let rollDice = Math.floor(Math.random() * 6) + 1;
  res.render("rollDice.ejs", { rollDice: rollDice });
});

app.get("/ig/:username", (req, res) => {
  let { username } = req.params;
  const instaData = require("./data.json");
  const data = instaData[username];
  console.log(data);
  if (data) {
    res.render("instagram.ejs", { data });
  }else{
    res.render("error.ejs")
  }
});
