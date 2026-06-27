const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  questionId: { type: String, required: true },
  questionText: { type: String, required: true },
  sampleAnswer: { type: String, required: true },
  userAnswer: { type: String, default: '' },
  score: { type: Number, default: 0 }, // 0 - 100
  feedback: { type: String, default: '' },
});

const interviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    roleCategory: {
      type: String,
      required: true,
      enum: ['Frontend Developer', 'Backend Developer', 'Fullstack Engineer', 'DevOps Engineer'],
    },
    difficulty: {
      type: String,
      required: true,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
    },
    questions: [questionSchema],
    overallScore: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['In Progress', 'Completed'],
      default: 'In Progress',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Interview', interviewSchema);
