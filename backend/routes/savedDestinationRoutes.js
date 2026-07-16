const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  saveDestination,
  getSavedDestinations,
  unsaveDestination,
} = require("../controllers/savedDestinationController.js");

router.post("/:id", protect, saveDestination);

router.get("/", protect, getSavedDestinations);

router.delete("/:id", protect, unsaveDestination);

module.exports = router;
