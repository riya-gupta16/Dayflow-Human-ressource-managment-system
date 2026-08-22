const mongoose = require("mongoose");

const payrollSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    baseSalary: { type: Number, required: true, default: 0 },
    allowances: { type: Number, default: 0 },
    deductions: { type: Number, default: 0 },
    // netSalary is derived, but stored too for easy read + payslip history snapshotting
    netSalary: { type: Number, default: 0 },
    lastUpdatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

payrollSchema.pre("save", function (next) {
  this.netSalary = this.baseSalary + this.allowances - this.deductions;
  next();
});

module.exports = mongoose.model("Payroll", payrollSchema);
