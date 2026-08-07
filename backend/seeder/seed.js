require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const Attraction = require("../models/Attraction");
const Event = require("../models/Event");
const User = require("../models/User");

const attractions = require("../data/attractions");
const events = require("../data/events");

const connectDB = require("../config/db");

const ADMIN_EMAIL = "admin@youexplore.com";
const ADMIN_PASSWORD = "Admin123!";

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

    // Ensure a default admin account exists so the Admin Dashboard is
    // reachable without manually editing the database. Left untouched if it
    // already exists, so re-running the seeder is safe.
    const existingAdmin = await User.findOne({ email: ADMIN_EMAIL });

    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

      await User.create({
        name: "Admin",
        email: ADMIN_EMAIL,
        password: hashedPassword,
        role: "admin",
      });

      console.log(`Admin account created — email: ${ADMIN_EMAIL}, password: ${ADMIN_PASSWORD}`);
    } else {
      console.log("Admin account already exists — left unchanged.");
    }

    console.log("Database seeded successfully.");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();
