const express = require('express');
const router = express.Router();
const { getUsers, getChurn } = require('../controllers/userController');

router.get('/', getUsers);
router.get('/churn', getChurn);

module.exports = router;
