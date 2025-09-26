const db = require('../db');

// Get revenue trends
exports.getRevenue = async (req, res) => {
  try {
    const revenue = await db('revenue')
      .select(db.raw("strftime('%Y-%m', date) as month"))
      .sum('amount as total')
      .groupBy('month')
      .orderBy('month');
    res.json(revenue);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};
