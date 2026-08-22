const Payroll = require("../models/Payroll");

// GET /api/payroll/me
const getMyPayroll = async (req, res) => {
  const payroll = await Payroll.findOne({ employee: req.user.id });
  if (!payroll) {
    return res.status(404).json({ message: "Payroll not set up yet - contact HR" });
  }
  res.json(payroll);
};

// GET /api/payroll/all  (admin)
const getAllPayroll = async (req, res) => {
  const records = await Payroll.find().populate("employee", "name employeeId email");
  res.json(records);
};

// PATCH /api/payroll/:employeeId  (admin) - create or update salary structure
const updatePayroll = async (req, res) => {
  try {
    const { baseSalary, allowances, deductions } = req.body;

    let payroll = await Payroll.findOne({ employee: req.params.employeeId });

    if (!payroll) {
      payroll = new Payroll({ employee: req.params.employeeId });
    }

    if (baseSalary !== undefined) payroll.baseSalary = baseSalary;
    if (allowances !== undefined) payroll.allowances = allowances;
    if (deductions !== undefined) payroll.deductions = deductions;
    payroll.lastUpdatedBy = req.user.id;

    await payroll.save(); // netSalary recalculated in pre-save hook

    res.json(payroll);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getMyPayroll, getAllPayroll, updatePayroll };
