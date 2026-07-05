const Attraction = require("../models/Attraction");

// ==============================
// Add New Attraction
// ==============================
const createAttraction = async (req, res) => {
  try {
    const {
      name,
      city,
      state,
      category,
      description,
      image,
      coordinates,
      rating,
    } = req.body;

    // Validate required fields
    if (!name || !city || !state || !category || !description) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields.",
      });
    }

    const attraction = await Attraction.create({
      name,
      city,
      state,
      category,
      description,
      image,
      coordinates,
      rating,
    });

    res.status(201).json({
      success: true,
      message: "Attraction created successfully.",
      attraction,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Get All Attractions
// ==============================
const getAttractions = async (req, res) => {
  try {
    const attractions = await Attraction.find();

    res.status(200).json({
      success: true,
      count: attractions.length,
      attractions,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Get Single Attraction
// ==============================
const getAttractionById = async (req, res) => {
  try {
    const attraction = await Attraction.findById(req.params.id);

    if (!attraction) {
      return res.status(404).json({
        success: false,
        message: "Attraction not found.",
      });
    }

    res.status(200).json({
      success: true,
      attraction,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Update Attraction
// ==============================
const updateAttraction = async (req, res) => {
  try {
    const attraction = await Attraction.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!attraction) {
      return res.status(404).json({
        success: false,
        message: "Attraction not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Attraction updated successfully.",
      attraction,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==============================
// Delete Attraction
// ==============================
const deleteAttraction = async (req, res) => {
  try {
    const attraction = await Attraction.findByIdAndDelete(req.params.id);

    if (!attraction) {
      return res.status(404).json({
        success: false,
        message: "Attraction not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Attraction deleted successfully.",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createAttraction,
  getAttractions,
  getAttractionById,
  updateAttraction,
  deleteAttraction,
};
