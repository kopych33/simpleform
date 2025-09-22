const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));

app.use(express.json());

app.post("/submit", (req, res) => {
  console.log("Received form JSON:", req.body);

  res.json({ message: "Form received", data: req.body });
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`http://localhost:4000`);
});
