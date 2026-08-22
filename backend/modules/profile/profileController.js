const User = require("../../shared/models/User");

// GET /api/profile/me
const getMyProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password -verificationToken");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

// PATCH /api/profile/me  - employee can only edit limited fields
const updateMyProfile = async (req, res) => {
  try {
    const allowedFields = ["phone", "address", "profilePicUrl"];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    }

    const user = await User.findByIdAndUpdate(req.user.id, updates, {
      new: true,
      runValidators: true,
    }).select("-password -verificationToken");

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PATCH /api/profile/:id  - admin can edit any field on any employee
const adminUpdateProfile = async (req, res) => {
  try {
    const disallowed = ["password", "_id", "email"]; // don't let admin silently overwrite these here
    const updates = { ...req.body };
    disallowed.forEach((f) => delete updates[f]);

    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).select("-password -verificationToken");

    if (!user) return res.status(404).json({ message: "Employee not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/profile/all  - admin, list all employees (used for admin dashboard employee list)
const getAllProfiles = async (req, res) => {
  const users = await User.find().select("-password -verificationToken");
  res.json(users);
};

module.exports = { getMyProfile, updateMyProfile, adminUpdateProfile, getAllProfiles };
