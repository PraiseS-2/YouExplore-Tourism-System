const mongoose = require("mongoose");

const recommendationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    interest: {
      type: String,
      default: "",
    },

    resultSnapshot: [
      {
        attraction: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Attraction",
        },
        score: Number,
      },
    ],
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: false,
    },
  },
);

module.exports = mongoose.model("Recommendation", recommendationSchema);
