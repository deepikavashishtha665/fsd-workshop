import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './db.js';

dotenv.config();
connectDB();
const app = express();
app.use(cors());
const PORT = 5000;

// Middleware
app.use(cors()); // Cross-Origin requests allow karne ke liye[cite: 4]
app.use(express.json()); // JSON data parse karne ke liye[cite: 4]

// In-Memory Data Storage (Temporary Array)[cite: 1, 3]
let students = [
  {
    id: 101,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    branch: "CSE",
    semester: 3,
    mobile: "9876543210"
  }
];

// Test Route
app.get('/', (req, res) => {
  res.send("Student Management API is running...");
});
// 1. GET ALL STUDENTS
app.get('/api/students', (req, res) => {
  res.status(200).json(students);
});

// 2. GET SINGLE STUDENT BY ID
app.get('/api/students/:id', (req, res) => {
  const studentId = parseInt(req.params.id);
  const student = students.find(s => s.id === studentId);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  res.status(200).json(student);
});

// 3. POST - ADD NEW STUDENT (WITH VALIDATION)
app.post('/api/students', (req, res) => {
  const { id, name, email, branch, semester, mobile } = req.body;

  // Server-side validation
  if (!id || !name || !email || !branch || !semester || !mobile) {
    return res.status(400).json({ message: "All fields are required!" });
  }

  // Duplicate ID check
  const existingStudent = students.find(s => s.id === parseInt(id));
  if (existingStudent) {
    return res.status(400).json({ message: "Student ID already exists!" });
  }

  const newStudent = {
    id: parseInt(id),
    name,
    email,
    branch,
    semester: parseInt(semester),
    mobile
  };

  students.push(newStudent);
  res.status(201).json({ message: "Student added successfully", student: newStudent });
});

// 4. PUT - UPDATE STUDENT
app.put('/api/students/:id', (req, res) => {
  const studentId = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === studentId);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { name, email, branch, semester, mobile } = req.body;

  students[index] = {
    ...students[index],
    name: name || students[index].name,
    email: email || students[index].email,
    branch: branch || students[index].branch,
    semester: semester ? parseInt(semester) : students[index].semester,
    mobile: mobile || students[index].mobile
  };

  res.status(200).json({ message: "Student updated successfully", student: students[index] });
});

// 5. DELETE - REMOVE STUDENT
app.delete('/api/students/:id', (req, res) => {
  const studentId = parseInt(req.params.id);
  const initialLength = students.length;
  
  students = students.filter(s => s.id !== studentId);

  if (students.length === initialLength) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json({ message: "Student deleted successfully" });
});

// Server Start
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});