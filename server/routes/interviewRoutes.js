const express = require('express');
const router = express.Router();
const { getInterviews, createInterviewSession, submitQuestionAnswer } = require('../controllers/interviewController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getInterviews);

router.post('/generate', protect, createInterviewSession);
router.post('/:id/answer', protect, submitQuestionAnswer);

module.exports = router;
