const Attendance = require("../models/Attendance");
const Leave = require("../models/Leave");

const todayStr = () => new Date().toISOString().split("T")[0];

// Blocks check-in if employee has approved leave covering today - this is the
// "attendance auto-reconciles with leave" workflow from the problem statement.
const isOnApprovedLeaveToday = async (employeeId) => {
  const today = todayStr();
  return Leave.findOne({
    employee: employeeId,
    status: "approved",
    startDate: { $lte: today },
    endDate: { $gte: today },
  });
};

// POST /api/attendance/checkin
const checkIn = async (req, res) => {
  try {
    const onLeave = await isOnApprovedLeaveToday(req.user.id);
    if (onLeave) {
      return res.status(400).json({ message: "You are on approved leave today - check-in not required" });
    }

    const date = todayStr();
    let record = await Attendance.findOne({ employee: req.user.id, date });
    if (record && record.checkIn) {
      return res.status(400).json({ message: "Already checked in today" });
    }

    if (!record) {
      record = await Attendance.create({ employee: req.user.id, date, checkIn: new Date(), status: "present" });
    } else {
      record.checkIn = new Date();
      record.status = "present";
      await record.save();
    }

    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/attendance/checkout
const checkOut = async (req, res) => {
  try {
    const date = todayStr();
    const record = await Attendance.findOne({ employee: req.user.id, date });
    if (!record || !record.checkIn) {
      return res.status(400).json({ message: "You haven't checked in today" });
    }
    record.checkOut = new Date();
    await record.save();
    res.json(record);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/attendance/my?range=weekly|daily
const getMyAttendance = async (req, res) => {
  const range = req.query.range === "weekly" ? 7 : 1;
  const since = new Date();
  since.setDate(since.getDate() - range);
  const sinceStr = since.toISOString().split("T")[0];

  const records = await Attendance.find({
    employee: req.user.id,
    date: { $gte: sinceStr },
  }).sort({ date: -1 });

  res.json(records);
};

// GET /api/attendance/all  (admin)
const getAllAttendance = async (req, res) => {
  const date = req.query.date || todayStr();
  const records = await Attendance.find({ date }).populate("employee", "name employeeId");
  res.json(records);
};

module.exports = { checkIn, checkOut, getMyAttendance, getAllAttendance };
