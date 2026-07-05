const { getRecommendations } = require("../services/recommendationService");

const recommend = async (req, res) => {
  try {
    const { city, category, interest } = req.body;

    const recommendations = await getRecommendations(city, category, interest);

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

module.exports = {
  recommend,
};
