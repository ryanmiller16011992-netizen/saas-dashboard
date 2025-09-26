const db = require('../db');

// Get aggregated usage
exports.getUsage = async (req, res) => {
  try {
    const usage = await db('usage')
      .select('date')
      .sum('logins as logins')
      .sum('feature_a as feature_a')
      .sum('feature_b as feature_b')
      .groupBy('date')
      .orderBy('date');
    res.json(usage);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};
