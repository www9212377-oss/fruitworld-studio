
const express = require("express");
const path = require("path");

const app = express();

const root = path.join(__dirname, "..");

app.use(express.static(path.join(root, "index.html")));

app.get("/", (req, res) => {
  res.sendFile(path.join(root, "index.html", "index.html"));
});

app.get("/style.css", (req, res) => {
  res.sendFile(path.join(root, "style.css", "style.css"));
});

app.get("/script.js", (req, res) => {
  res.sendFile(path.join(root, "script.js", "script.js"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("FruitWorld Studio is running!");
});
