const SavedDestination = require("../models/SavedDestination");

const saveDestination = async (req, res) => {
  try {
    const saved = await SavedDestination.create({
      user: req.user.id,
      attraction: req.params.id,
    });

    res.status(201).json({
      success: true,
      message: "Destination saved successfully.",
      saved,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Destination already saved.",
      });
    }

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const unsaveDestination = async (req, res) => {
  try {
    const saved = await SavedDestination.findOneAndDelete({
      user: req.user.id,
      attraction: req.params.id,
    });

    if (!saved) {
      return res.status(404).json({
        success: false,
        message: "Saved destination not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Destination removed from saved list.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getSavedDestinations = async (req, res) => {
  try {
    const saved = await SavedDestination.find({
      user: req.user.id,
    }).populate("attraction");

    res.json({
      success: true,
      count: saved.length,
      saved,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  saveDestination,
  getSavedDestinations,
  unsaveDestination,
};
