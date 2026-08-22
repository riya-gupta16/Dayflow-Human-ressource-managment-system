require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const leaveRoutes = require("./routes/leaveRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const devRoutes = require("./routes/devRoutes"); // TEMP - remove once real auth exists

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ status: "Dayflow API running" }));

// Person A's modules
app.use("/api/leave", leaveRoutes);
app.use("/api/attendance", attendanceRoutes);

// TEMP dev auth - Person B will replace with /api/auth/*
app.use("/api/dev", devRoutes);

// Person B will mount their own routes here, e.g.:
// app.use("/api/auth", authRoutes);
// app.use("/api/profile", profileRoutes);
// app.use("/api/payroll", payrollRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
