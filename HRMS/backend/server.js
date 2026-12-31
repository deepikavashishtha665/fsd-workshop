const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json()); // JSON data padhne ke liye

// Employee ka structure
const Employee = mongoose.model(
  "Employee",
  new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    department: String,
  })
);

app.get("/", (req, res) => {
  res.send("HRMS API chal rahi hai");
});

// naya employee add karna
app.post("/employees", async (req, res) => {
  try {
    res.status(201).json(await Employee.create(req.body));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// sab employees dekhna
app.get("/employees", async (req, res) => {
  try {
    res.json(await Employee.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err.message));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server port ${PORT} par chal raha hai`));
module.exports = app;