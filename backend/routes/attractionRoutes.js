const express = require("express");

const router = express.Router();

const {
  createAttraction,
  getAttractions,
  getAttractionById,
  updateAttraction,
  deleteAttraction,
} = require("../controllers/attractionController");

const { protect, admin } = require("../middleware/authMiddleware");

// Create Attraction
router.post("/", protect, admin, createAttraction);

// Get All Attractions
router.get("/", getAttractions);

// Get Single Attraction
router.get("/:id", getAttractionById);

// Update Attraction
router.put("/:id", protect, admin, updateAttraction);

// Delete Attraction
router.delete("/:id", protect, admin, deleteAttraction);

module.exports = router;
