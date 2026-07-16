const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const attractionRoutes = require("./routes/attractionRoutes");
const eventRoutes = require("./routes/eventRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");
const savedDestinationRoutes = require("./routes/savedDestinationRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

const app = express();

connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/attractions", attractionRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/recommendation", recommendationRoutes);
app.use("/api/saved-destinations", savedDestinationRoutes);
app.use("/api/reviews", reviewRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Tourism and Events Management System API is Running...");
});

// Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
