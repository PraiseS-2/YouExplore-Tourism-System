require("dotenv").config();

const mongoose = require("mongoose");

const Attraction = require("../models/Attraction");
const Event = require("../models/Event");

const attractions = require("../data/attractions");
const events = require("../data/events");

const connectDB = require("../config/db");

const importData = async () => {
  try {
    await connectDB();

    console.log("Connected to MongoDB");

    // Clear old data
    await Event.deleteMany();
    await Attraction.deleteMany();

    console.log("Old data removed");

    // Insert attractions
    const insertedAttractions = await Attraction.insertMany(attractions);

    console.log(`${insertedAttractions.length} attractions inserted`);

    // Create lookup map
    const attractionMap = {};

    insertedAttractions.forEach((attraction) => {
      attractionMap[attraction.name] = attraction._id;
    });

    // Convert attractionName -> attraction ObjectId
    const formattedEvents = events.map((event) => ({
      attraction: attractionMap[event.attractionName],
      title: event.title,
      location: event.location,
      category: event.category,
      description: event.description,
      date: event.date,
      image: event.image,
      status: event.status,
    }));

    await Event.insertMany(formattedEvents);

    console.log(`${formattedEvents.length} events inserted`);

    console.log("Database seeded successfully.");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();
