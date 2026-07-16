const { getRecommendations } = require("../services/recommendationService");
const Recommendation = require("../models/Recommendation");

const recommend = async (req, res) => {
  try {
    const { city, category, interest } = req.body;

    const recommendations = await getRecommendations(city, category, interest);

    if (req.user) {
      await Recommendation.create({
        user: req.user.id,
        city,
        category,
        interest,
        resultSnapshot: recommendations.map((item) => ({
          attraction: item.attraction._id,
          score: item.score,
        })),
      });
    }

    res.status(200).json({
      success: true,
      count: recommendations.length,
      recommendations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getRecommendationHistory = async (req, res) => {
  try {
    const history = await Recommendation.find({ user: req.user.id })
      .populate("resultSnapshot.attraction")
      .sort({ created_at: -1 })
      .limit(20);

    res.status(200).json({
      success: true,
      count: history.length,
      history,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  recommend,
  getRecommendationHistory,
};
