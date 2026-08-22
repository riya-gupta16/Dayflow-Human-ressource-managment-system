const express = require("express");
const { protect, adminOnly } = require("../../shared/middleware/auth");
const { getMyPayroll, getAllPayroll, updatePayroll } = require("./payrollController");

const router = express.Router();

router.get("/me", protect, getMyPayroll);
router.get("/all", protect, adminOnly, getAllPayroll);
router.patch("/:employeeId", protect, adminOnly, updatePayroll);

module.exports = router;
