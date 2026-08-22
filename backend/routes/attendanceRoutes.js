const express = require("express");
const { protect, adminOnly } = require("../middleware/auth");
const {
  checkIn,
  checkOut,
  getMyAttendance,
  getAllAttendance,
} = require("../controllers/attendanceController");

const router = express.Router();

router.post("/checkin", protect, checkIn);
router.post("/checkout", protect, checkOut);
router.get("/my", protect, getMyAttendance);
router.get("/all", protect, adminOnly, getAllAttendance);

module.exports = router;
