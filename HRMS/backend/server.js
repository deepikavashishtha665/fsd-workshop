const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

const Employee = mongoose.model(
  "Employee",
  new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    department: String,
    designation: String,
    salary: { type: Number, min: 0 },
  })
);

app.get("/", (req, res) => {
  res.send("HRMS API chal rahi hai");
});

// add
app.post("/employees", async (req, res) => {
  try {
    res.status(201).json(await Employee.create(req.body));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// list, department filter aur name search
app.get("/employees", async (req, res) => {
  try {
    const { department, name } = req.query;
    const filter = {};
    if (department) filter.department = department;
    if (name) {
      const safe = String(name).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.name = new RegExp(safe, "i");
    }
    res.json(await Employee.find(filter));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ek employee
app.get("/employees/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ error: "Employee nahi mila" });
    res.json(employee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// update
app.put("/employees/:id", async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!employee) return res.status(404).json({ error: "Employee nahi mila" });
    res.json(employee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// delete
app.delete("/employees/:id", async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ error: "Employee nahi mila" });
    res.json({ message: "Employee delete ho gaya" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// galat route
app.use((req, res) => {
  res.status(404).json({ error: "Route nahi mila" });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err.message));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server port ${PORT} par chal raha hai`));
module.exports = app;