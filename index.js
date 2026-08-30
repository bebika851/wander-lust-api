import express from "express";
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});

//how to convert js to multithreading if its single threaded
//js is by default sycnchrounous cuz it uses interpreter
