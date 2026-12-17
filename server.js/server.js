
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>FruitWorld Studio</title>
      <style>
        body {
          background: #101018;
          color: white;
          font-family: Arial;
          text-align: center;
          padding: 50px 15px;
        }
        h1 { color: #ffb52e; }
        button {
          background: #ffb52e;
          border: none;
          padding: 14px 25px;
          border-radius: 10px;
          font-size: 18px;
        }
      </style>
    </head>
    <body>
      <h1>🍎 FruitWorld Studio</h1>
      <h2>مرحباً بك في عالم الإبداع</h2>
      <p>منصتك الإبداعية للذكاء الاصطناعي</p>
      <button>ابدأ الآن</button>
    </body>
    </html>
  `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log("FruitWorld Studio is running");
});
