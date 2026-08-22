const express = require("express");
const { protect, adminOnly } = require("../../shared/middleware/auth");
const {
  getMyProfile,
  updateMyProfile,
  adminUpdateProfile,
  getAllProfiles,
} = require("./profileController");

const router = express.Router();

router.get("/me", protect, getMyProfile);
router.patch("/me", protect, updateMyProfile);
router.get("/all", protect, adminOnly, getAllProfiles);
router.patch("/:id", protect, adminOnly, adminUpdateProfile);

module.exports = router;
