const mongoose = require("mongoose");

const savedDestinationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    attraction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Attraction",
      required: true,
    },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: false,
    },
  },
);

savedDestinationSchema.index({ user: 1, attraction: 1 }, { unique: true });

module.exports = mongoose.model("SavedDestination", savedDestinationSchema);
