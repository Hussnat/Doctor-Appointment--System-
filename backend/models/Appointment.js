const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({

  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",    // ✔ Correct ref
    required: true,
  },
  date: { type: String, required: true },
  time: { type: String, required: true },
  reason: { type: String },
  status: { type: String, default: "Pending" },
}, { timestamps: true });

module.exports = mongoose.model("Appointment", appointmentSchema);
