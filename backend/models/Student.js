const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    rollNo: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      unique: true,
      maxlength: 30,
    },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    branch: { type: String, required: true, enum: ["CSE", "IT", "ECE"] },
    marks: { type: Number, required: true, min: 0, max: 100 },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Student", schema);
