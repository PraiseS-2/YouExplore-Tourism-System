const express = require("express");

const router = express.Router();

const {
  createAttraction,
  getAttractions,
  getAttractionById,
  updateAttraction,
  deleteAttraction,
} = require("../controllers/attractionController");

// Create Attraction
router.post("/", createAttraction);

// Get All Attractions
router.get("/", getAttractions);

// Get Single Attraction
router.get("/:id", getAttractionById);

// Update Attraction
router.put("/:id", updateAttraction);

// Delete Attraction
router.delete("/:id", deleteAttraction);

module.exports = router;
