const Leave = require("./Leave");
const User = require("../../shared/models/User");

const daysBetween = (start, end) => {
  const ms = new Date(end) - new Date(start);
  return Math.floor(ms / (1000 * 60 * 60 * 24)) + 1;
};

// POST /api/leave/apply
const applyLeave = async (req, res) => {
  try {
    const { leaveType, startDate, endDate, remarks } = req.body;

    if (new Date(endDate) < new Date(startDate)) {
      return res.status(400).json({ message: "End date cannot be before start date" });
    }

    const numDays = daysBetween(startDate, endDate);
    const user = await User.findById(req.user.id);

    // Balance check (paid/sick only - unpaid has no cap)
    if (leaveType !== "unpaid" && user.leaveBalance[leaveType] < numDays) {
      return res.status(400).json({
        message: `Insufficient ${leaveType} leave balance. Available: ${user.leaveBalance[leaveType]} day(s), requested: ${numDays}`,
      });
    }

    // Conflict check - overlapping approved leave for same employee
    const overlap = await Leave.findOne({
      employee: req.user.id,
      status: { $in: ["pending", "approved"] },
      startDate: { $lte: endDate },
      endDate: { $gte: startDate },
    });
    if (overlap) {
      return res.status(400).json({ message: "You already have a leave request overlapping these dates" });
    }

    const leave = await Leave.create({
      employee: req.user.id,
      leaveType,
      startDate,
      endDate,
      remarks,
    });

    res.status(201).json(leave);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/leave/my
const getMyLeaves = async (req, res) => {
  const leaves = await Leave.find({ employee: req.user.id }).sort({ createdAt: -1 });
  res.json(leaves);
};

// GET /api/leave/all  (admin)
const getAllLeaves = async (req, res) => {
  const leaves = await Leave.find().populate("employee", "name employeeId email").sort({ createdAt: -1 });
  res.json(leaves);
};

// PATCH /api/leave/:id/status  (admin)
const updateLeaveStatus = async (req, res) => {
  try {
    const { status, comment } = req.body;
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Status must be approved or rejected" });
    }

    const leave = await Leave.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: "Leave request not found" });

    leave.status = status;
    leave.adminComment = comment || "";
    await leave.save();

    // Deduct balance only on approval, only for paid/sick
    if (status === "approved" && leave.leaveType !== "unpaid") {
      const numDays = daysBetween(leave.startDate, leave.endDate);
      await User.findByIdAndUpdate(leave.employee, {
        $inc: { [`leaveBalance.${leave.leaveType}`]: -numDays },
      });
    }

    res.json(leave);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { applyLeave, getMyLeaves, getAllLeaves, updateLeaveStatus };
