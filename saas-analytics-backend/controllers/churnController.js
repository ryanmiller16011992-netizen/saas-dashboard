const db = require('../db');

exports.getChurn = async (req, res) => {
  try {
    const { from, to, subscription } = req.query;

    let query = db('users');

    if (from) query = query.where('signup_date', '>=', from);
    if (to) query = query.where('signup_date', '<=', to);
    if (subscription) query = query.where('subscription_tier', subscription);

    const total = await query.clone().count('* as count').first();
    const churned = await query.clone().where('churned', true).count('* as count').first();

    res.json({
      data: {
        total: total.count,
        churned: churned.count
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
