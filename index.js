const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Merhaba dünhshshya!");
});

app.listen(3000, () => {
  console.log("Sahhhhhhunucu 3000 numaralı portta çalışıyor");
});
