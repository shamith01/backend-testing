const express = require("express");
const cors = require("cors");
const app = express();
const mongoose = require("mongoose");
require("dotenv").config();
const port = process.env.PORT || 5000;
const route = require("./routes/route");

app.use(express.json());
app.use(cors());

// mongoose
//   .connect(process.env.URI)
//   .then(() => console.log("db connected"))
//   .catch((err) => console.log(err));

app.use("/api", route);
app.listen(port, () => {
  console.log(`server running on Port:${port}`);
});

app.get("/", (req, res) => {
  res.send("hello");
  return res.status(200).json("backend working");
});
