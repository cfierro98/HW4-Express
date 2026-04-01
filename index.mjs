import express from "express";
import randomColor from "random-hex-color";

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", async (req, res) => {
    let url = "https://type.fit/api/quotes";
    let response = await fetch(url);
    let data = await response.json();
    let random = data[Math.floor(Math.random() * data.length)];

    let quote = {
        quote: random.text,
        author: random.author || "Unknown"
    };


    res.render("index", { quote });
});

app.get("/database", (req, res) => {
    res.render("database");
});

app.get("/cybersecurity", (req, res) => {

    res.render("cybersecurity");
});


app.get("/webdev", (req, res) => {
    let color = randomColor();
    res.render("webdev", { color });
});

app.get("/api/color", (req, res) => {
    const color = randomColor();
    res.json({ color });
});


app.get("/proglang", (req, res) => {
    res.render("proglang");
});

app.listen(3000, () => {
    console.log("server started on http://localhost:3000");
});