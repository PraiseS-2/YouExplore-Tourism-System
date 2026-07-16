const express = require("express");

const router = express.Router();

const {
  recommend,
  getRecommendationHistory,
} = require("../controllers/recommendationController");

const { protect, optionalAuth } = require("../middleware/authMiddleware");

// Get Recommendations (works for guests; saves history when logged in)
router.post("/", optionalAuth, recommend);

// Get Recommendation History (logged-in users only)
router.get("/history", protect, getRecommendationHistory);

module.exports = router;
