const express = require("express");
const router = express.Router();
const Student = require("../models/student");


// ➕ ADD STUDENT
router.post("/add-student", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();

    res.json({
      success: true,
      message: "Student added",
      student
    });

  } catch (error) {
    res.status(500).json(error);
  }
});


// 📋 GET ALL STUDENTS
router.get("/all-students", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);

  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;