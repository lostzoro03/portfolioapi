const express = require("express");
const mongoose = require("mongoose");
const app = express();
require("dotenv").config();

const usercontroller = require("./controllers/usercontroller");
const skillscontroller = require("./controllers/skillscontroller");
const projectcontroller = require("./controllers/projectcontroller");
const conatctcontroller = require("./controllers/contactcontroller");

app.use(express.json());

app.use("/api", usercontroller);
app.use("/api", skillscontroller);
app.use("/api", projectcontroller);
app.use("/api", conatctcontroller);

mongoose
  .connect("mongodb://localhost:27017")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Connection error:", err));

app.listen(3000, () => console.log("Server running on port 3000"));
