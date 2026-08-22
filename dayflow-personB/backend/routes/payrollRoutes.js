const express = require("express");
const { protect, adminOnly } = require("../middleware/auth");
const { getMyPayroll, getAllPayroll, updatePayroll } = require("../controllers/payrollController");

const router = express.Router();

router.get("/me", protect, getMyPayroll);
router.get("/all", protect, adminOnly, getAllPayroll);
router.patch("/:employeeId", protect, adminOnly, updatePayroll);

module.exports = router;
