const express = require("express");
const router = express.Router();
const { bookAppointment, getMyAppointments, getDoctorAppointments, updateStatus } = require("../controllers/appointmentController");
const { protect } = require("../middleware/authMiddleware");

// Patient routes
router.post("/", protect(["patient"]), bookAppointment);
router.get("/my", protect(["patient"]), getMyAppointments);

// Doctor routes
router.get("/doctor", protect(["doctor"]), getDoctorAppointments);
router.put("/:id", protect(["doctor"]), updateStatus);

module.exports = router;