const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  getProfile,
  getUsers,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// Public Routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected Routes
router.get("/profile", protect, getProfile);
router.get("/users", protect, getUsers);

module.exports = router;
