const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  matric: { type: String, required: true, unique: true },
  department: { type: String, required: true },
  level: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);