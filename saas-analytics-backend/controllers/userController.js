const db = require('../db');

// Get all users
exports.getUsers = async (req, res) => {
  try {
    const users = await db('users').select('*');
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Get churn stats
exports.getChurn = async (req, res) => {
  try {
    const churned = await db('users').count('id as churned').where('churned', 1);
    const total = await db('users').count('id as total');
    res.json({ churned: churned[0].churned, total: total[0].total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};
