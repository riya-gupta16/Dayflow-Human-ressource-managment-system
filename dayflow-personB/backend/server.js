require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const payrollRoutes = require("./routes/payrollRoutes");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ status: "Dayflow API running" }));

// Person B's modules
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/payroll", payrollRoutes);

// Person A will mount their own routes here, e.g.:
// app.use("/api/leave", leaveRoutes);
// app.use("/api/attendance", attendanceRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
