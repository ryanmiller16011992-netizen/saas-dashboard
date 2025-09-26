const express = require('express');
const router = express.Router();
const { getMarketing } = require('../controllers/marketingController');

router.get('/', getMarketing);

module.exports = router;
