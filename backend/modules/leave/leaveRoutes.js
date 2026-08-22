const express = require("express");
const { protect, adminOnly } = require("../../shared/middleware/auth");
const {
  applyLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus,
} = require("./leaveController");

const router = express.Router();

router.post("/apply", protect, applyLeave);
router.get("/my", protect, getMyLeaves);
router.get("/all", protect, adminOnly, getAllLeaves);
router.patch("/:id/status", protect, adminOnly, updateLeaveStatus);

module.exports = router;
