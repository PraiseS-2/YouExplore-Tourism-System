const express = require("express");

const router = express.Router();

const {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");

const { protect, admin } = require("../middleware/authMiddleware");

// Create Event
router.post("/", protect, admin, createEvent);

// Get All Events
router.get("/", getEvents);

// Get Single Event
router.get("/:id", getEventById);

// Update Event
router.put("/:id", protect, admin, updateEvent);

// Delete Event
router.delete("/:id", protect, admin, deleteEvent);

module.exports = router;
