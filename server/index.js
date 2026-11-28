require("dotenv").config();
const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

// API routes
app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.get("/home", (req, res) => {
    res.send("Welcome!");
});

app.listen(PORT, () => {
    console.log("Server is running on port " + PORT);
});