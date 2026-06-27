const express = require('express');
const router = express.Router();
const { getPortfolio, updatePortfolio } = require('../controllers/portfolioController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(getPortfolio)
  .put(protect, updatePortfolio);

module.exports = router;
