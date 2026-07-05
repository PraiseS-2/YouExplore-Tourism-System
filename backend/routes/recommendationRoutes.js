const express = require("express");

const router = express.Router();

const { recommend } = require("../controllers/recommendationController");

// Get Recommendations
router.post("/", recommend);

module.exports = router;
