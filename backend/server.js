const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
// const adminRoutes = require("./routes/adminRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
// const dashboardRoutes = require("./routes/dashboardRoutes");
const appointmentRoutes=require("./routes/appointmentRoutes")

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));


// Routes
app.use("/api/auth", authRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments",appointmentRoutes)

// app.use("/api/admin", adminRoutes); // ✅ now mounted at /api/admin

// app.use("/api/dashboard", dashboardRoutes); // user dashboard
app.get('/', (req, res) => {
  res.send('Doctor Appointment Backend is Running...');
});

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on portt ${PORT}`));
module.exports=app;
