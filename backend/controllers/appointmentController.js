const Appointment = require("../models/Appointment");
const User = require("../models/User"); 

// 1. Book Appointment 
exports.bookAppointment = async (req, res) => {
  try {
    const { doctor, date, time, reason } = req.body;
    
    const appointment = new Appointment({
      patient: req.user.id, 
      doctor,
      date,
      time,
      reason,
    });
    
    const saved = await appointment.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 2. My Appointments (
exports.getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.user.id })
      .populate("doctor", "name email specialization"); 
    
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 3. Doctor Appointments 
exports.getDoctorAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctor: req.user.id })
      .populate("patient", "name email"); 
    
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 4. Update Status 
exports.updateStatus = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });

    appointment.status = req.body.status; // "Accepted", "Rejected", "Completed"
    const updated = await appointment.save();
    
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};