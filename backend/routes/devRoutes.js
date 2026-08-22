// TEMPORARY - DELETE once Person B's real /api/auth/login is ready.
// Lets you generate a working JWT + test users without waiting on the Auth module.

const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// POST /api/dev/seed-and-login  { role: "employee" | "admin" }
router.post("/seed-and-login", async (req, res) => {
  try {
    const role = req.body.role === "admin" ? "admin" : "employee";
    const email = role === "admin" ? "admin@test.com" : "emp@test.com";

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        employeeId: role === "admin" ? "ADM001" : "EMP001",
        name: role === "admin" ? "Test Admin" : "Test Employee",
        email,
        password: "not-hashed-dev-only",
        role,
        isEmailVerified: true,
      });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
