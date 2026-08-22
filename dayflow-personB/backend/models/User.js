// SHARED MODEL - owned jointly. If you need a new field, tell your teammate before changing this file.
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    employeeId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // hashed, handled by Person B (Auth module)
    role: { type: String, enum: ["employee", "admin"], default: "employee" },
    isEmailVerified: { type: Boolean, default: false },
    verificationToken: { type: String }, // added by Person B for email verification flow

    // Profile fields - Person B owns editing logic
    phone: { type: String },
    address: { type: String },
    profilePicUrl: { type: String },
    jobTitle: { type: String },

    // Leave balance - Person A reads/writes this
    leaveBalance: {
      paid: { type: Number, default: 12 },
      sick: { type: Number, default: 6 },
      unpaid: { type: Number, default: 0 }, // unpaid leave has no cap, tracked for reporting only
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
