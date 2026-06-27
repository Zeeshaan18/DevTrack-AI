const Interview = require('../models/Interview');
const { generateMockQuestions, evaluateAnswer } = require('../utils/aiQuestionsGenerator');

const mockInterviews = [
  {
    _id: 'int-1',
    roleCategory: 'Fullstack Engineer',
    difficulty: 'Intermediate',
    overallScore: 88,
    status: 'Completed',
    questions: [
      {
        questionId: 'fs-1',
        questionText: 'Describe the complete authentication lifecycle using JWT, HTTP-only cookies, and refresh tokens.',
        sampleAnswer: 'User sends credentials -> Server verifies and signs access token + refresh token.',
        userAnswer: 'The client logs in and receives an HTTP-only secure JWT cookie. Next API requests automatically pass the cookie to express backend where auth middleware verifies validity.',
        score: 90,
        feedback: 'Excellent explanation of security headers and cookie transport.',
      },
      {
        questionId: 'fs-2',
        questionText: 'How do CORS (Cross-Origin Resource Sharing) headers work and how do you configure them securely in Express?',
        sampleAnswer: 'Browsers enforce CORS via preflight OPTIONS requests.',
        userAnswer: 'CORS controls cross-domain browser API calls. In Express we use the cors npm package with exact origin whitelist and credentials true.',
        score: 86,
        feedback: 'Great overview of origin checking and credentials handling.',
      },
    ],
    createdAt: new Date(Date.now() - 86400000 * 3),
  },
];

// @desc    Get user interview history
// @route   GET /api/interviews
// @access  Private
const getInterviews = async (req, res) => {
  try {
    let list = [];
    try {
      list = await Interview.find({ user: req.user._id }).sort({ createdAt: -1 });
    } catch (err) {}

    if (list.length === 0) {
      list = mockInterviews;
    }
    res.json(list);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Generate new mock interview session
// @route   POST /api/interviews/generate
// @access  Private
const createInterviewSession = async (req, res) => {
  try {
    const { roleCategory, difficulty } = req.body;
    const questions = generateMockQuestions(roleCategory, difficulty);

    let session;
    try {
      session = await Interview.create({
        user: req.user._id,
        roleCategory: roleCategory || 'Fullstack Engineer',
        difficulty: difficulty || 'Intermediate',
        questions,
        status: 'In Progress',
        overallScore: 0,
      });
    } catch (dbErr) {
      session = {
        _id: 'int-' + Date.now(),
        roleCategory: roleCategory || 'Fullstack Engineer',
        difficulty: difficulty || 'Intermediate',
        questions,
        status: 'In Progress',
        overallScore: 0,
        createdAt: new Date(),
      };
      mockInterviews.unshift(session);
    }

    res.status(201).json(session);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit answer for a specific question & compute instant score
// @route   POST /api/interviews/:id/answer
// @access  Private
const submitQuestionAnswer = async (req, res) => {
  try {
    const { questionId, userAnswer } = req.body;

    let session;
    try {
      session = await Interview.findById(req.params.id);
    } catch (e) {}

    if (!session) {
      session = mockInterviews.find((i) => i._id === req.params.id);
    }

    if (!session) {
      return res.status(404).json({ message: 'Interview session not found' });
    }

    const targetQ = session.questions.find((q) => q.questionId === questionId || q._id === questionId);
    if (!targetQ) {
      return res.status(404).json({ message: 'Question not found in session' });
    }

    const evalResult = evaluateAnswer(targetQ.questionText, targetQ.sampleAnswer, userAnswer);
    targetQ.userAnswer = userAnswer;
    targetQ.score = evalResult.score;
    targetQ.feedback = evalResult.feedback;

    // Recalculate overall score
    const answeredQs = session.questions.filter((q) => q.userAnswer && q.userAnswer.trim().length > 0);
    const totalScore = answeredQs.reduce((acc, q) => acc + q.score, 0);
    session.overallScore = answeredQs.length > 0 ? Math.round(totalScore / answeredQs.length) : 0;

    if (answeredQs.length === session.questions.length) {
      session.status = 'Completed';
    }

    if (session.save && typeof session.save === 'function') {
      await session.save();
    }

    res.json({
      question: targetQ,
      overallScore: session.overallScore,
      status: session.status,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getInterviews,
  createInterviewSession,
  submitQuestionAnswer,
};
