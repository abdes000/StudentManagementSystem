const express = require("express");
const Student = require("../models/Student");
const router = express.Router();

function fields(body) {
  const { rollNo, name, branch, marks } = body ?? {};
  if (
    typeof rollNo !== "string" ||
    !rollNo.trim() ||
    typeof name !== "string" ||
    !name.trim() ||
    !["CSE", "IT", "ECE"].includes(branch) ||
    typeof marks !== "number" ||
    !Number.isFinite(marks) ||
    marks < 0 ||
    marks > 100
  ) {
    const err = new Error("Enter valid student details");
    err.status = 400;
    throw err;
  }

  return {
    rollNo: rollNo.trim().toUpperCase(),
    name: name.trim(),
    branch,
    marks,
  };
}

router.get("/", async (req, res) => {
  const students = await Student.find().sort({ rollNo: 1 });
  res.json(students);
});

router.post("/", async (req, res) => {
  const student = await Student.create(fields(req.body));
  res.status(201).json(student);
});
router.put("/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    fields(req.body),
    { new: true, runValidators: true },
  );
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.json(student);
});

router.delete("/:id", async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.json({ message: "Student deleted" });
});

module.exports = router;

