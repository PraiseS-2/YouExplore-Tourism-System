const express = require("express");

const router = express.Router();

const {
  createReview,
  getReviewsByAttraction,
  getMyReviews,
  deleteReview,
} = require("../controllers/reviewController");

const { protect } = require("../middleware/authMiddleware");

// Get Logged-in User's Reviews (must come before the /:attractionId param route)
router.get("/mine", protect, getMyReviews);

// Create Review For An Attraction
router.post("/:attractionId", protect, createReview);

// Get Reviews For An Attraction
router.get("/:attractionId", getReviewsByAttraction);

// Delete Review
router.delete("/:id", protect, deleteReview);

module.exports = router;
