require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./shared/config/db");

const authRoutes = require("./modules/auth/authRoutes");
const profileRoutes = require("./modules/profile/profileRoutes");
const payrollRoutes = require("./modules/payroll/payrollRoutes");
const leaveRoutes = require("./modules/leave/leaveRoutes");
const attendanceRoutes = require("./modules/attendance/attendanceRoutes");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "Dayflow API running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/payroll", payrollRoutes);
app.use("/api/leave", leaveRoutes);
app.use("/api/attendance", attendanceRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});