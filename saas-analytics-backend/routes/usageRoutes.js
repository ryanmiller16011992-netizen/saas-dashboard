const express = require('express');
const router = express.Router();
const { getUsage } = require('../controllers/usageController');

router.get('/', getUsage);

module.exports = router;
