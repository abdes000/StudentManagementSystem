require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const auth = require("./routes/auth.js");
const students = require("./routes/students.js");
const requireAuth = require("./authMiddleware.js");
const Student = require("./models/Student.js");
const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN }));
app.use(express.json({ limit: "16kb" }));

app.get("/", (_req, res) => res.send("Student API ready"));
app.use("/api/auth", auth);
app.use("/api/students", requireAuth, students);
app.use((_req, res) => res.status(404).json({ error: "Not found" }));

app.use((err, _req, res, next) => {
  if (err.code === 11000) {
    return res.status(409).json({ error: "Roll number already exists" });
  }
  if (
    err.name === "ValidationError" ||
    err.name === "CastError" ||
    err.status === 400
  ) {
    return res.status(400).json({ error: "Invalid students or JSON" });
  }
  if (err.status === 413) {
    return res.status(413).json({ error: "Request too large" });
  }
  console.error(err.message);
  res.status(500).json({ error: "Server error" });
});

async function start() {
  if (
    !process.env.MONGODB_URI ||
    !process.env.FRONTEND_ORIGIN ||
    !process.env.ADMIN_USER ||
    !/^(\$2[aby]\$)/.test(process.env.ADMIN_HASH || "") ||
    !/^[a-f0-9]{64}$/i.test(process.env.JWT_SECRET || "")
  )
    throw new Error("Check backend .env configuration");

  await mongoose.connect(process.env.MONGODB_URI);
  await Student.init();
  console.log("MongoDB connected");
  app.listen(Number(process.env.PORT || 3000), "127.0.0.1", () =>
    console.log("Server running at http://127.0.0.1:3000"),
  );
}
start().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
