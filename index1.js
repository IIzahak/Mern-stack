import express from "express"
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/world", (req, res) => {
  res.send("Hello World! 2");
});

app.get("/test3", (req, res) => {
  res.redirect("https://www.google.com");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

