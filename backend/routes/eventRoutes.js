const express = require("express");

const router = express.Router();

const {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");

// Create Event
router.post("/", createEvent);

// Get All Events
router.get("/", getEvents);

// Get Single Event
router.get("/:id", getEventById);

// Update Event
router.put("/:id", updateEvent);

// Delete Event
router.delete("/:id", deleteEvent);

module.exports = router;
