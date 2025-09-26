const db = require('../db');

// Get marketing performance
exports.getMarketing = async (req, res) => {
  try {
    const marketing = await db('marketing')
      .select('campaign', 'channel')
      .sum('leads as leads')
      .sum('conversions as conversions')
      .groupBy('campaign', 'channel');
    res.json(marketing);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};
