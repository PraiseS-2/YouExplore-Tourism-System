const Attraction = require("../models/Attraction");
const Event = require("../models/Event");

const getRecommendations = async (city, category, interest) => {
  // Find attractions matching city and category
  const attractions = await Attraction.find({
    city,
    category,
    status: "Active",
  });

  const recommendations = [];

  for (const attraction of attractions) {
    // Find upcoming events for this attraction
    const events = await Event.find({
      attraction: attraction._id,
      status: "Upcoming",
    });

    // Calculate recommendation score
    let score = 0;

    // Rule 1: City match
    score += 40;

    // Rule 2: Category match
    score += 40;

    // Rule 3: Interest match
    let interestMatched = false;

    if (
      interest &&
      (attraction.description.toLowerCase().includes(interest.toLowerCase()) ||
        attraction.name.toLowerCase().includes(interest.toLowerCase()))
    ) {
      score += 20;
      interestMatched = true;
    }

    // Build recommendation reason
    const reasons = [
      `City matches (${city})`,
      `Category matches (${category})`,
    ];

    if (interestMatched) {
      reasons.push(`Interest "${interest}" matches this attraction`);
    }

    recommendations.push({
      attraction,
      events,
      score,
      reason: reasons.join(", "),
    });
  }

  // Highest score first
  recommendations.sort((a, b) => b.score - a.score);

  return recommendations;
};

module.exports = {
  getRecommendations,
};
