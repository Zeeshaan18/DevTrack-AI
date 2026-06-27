const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    personalInfo: {
      headline: { type: String, default: 'Full Stack MERN & AI Developer' },
      location: { type: String, default: 'San Francisco, CA' },
      bio: { type: String, default: 'Building modern web experiences with cutting-edge technologies.' },
      phone: { type: String, default: '+1 (555) 019-2834' },
      website: { type: String, default: 'https://devtrack-ai.example.com' },
    },
    skills: [
      {
        category: { type: String, required: true }, // e.g., Frontend, Backend, Database, DevOps
        items: [{ type: String }],
      },
    ],
    education: [
      {
        institution: { type: String, required: true },
        degree: { type: String, required: true },
        field: { type: String, default: 'Computer Science' },
        startYear: { type: String },
        endYear: { type: String },
      },
    ],
    experience: [
      {
        company: { type: String, required: true },
        position: { type: String, required: true },
        duration: { type: String, required: true },
        description: { type: String },
      },
    ],
    certificates: [
      {
        title: { type: String, required: true },
        issuer: { type: String, required: true },
        year: { type: String, required: true },
        link: { type: String, default: '' },
      },
    ],
    socialLinks: {
      github: { type: String, default: 'https://github.com' },
      linkedin: { type: String, default: 'https://linkedin.com' },
      twitter: { type: String, default: 'https://twitter.com' },
      portfolio: { type: String, default: 'https://devtrack-ai.example.com' },
    },
    viewsCount: {
      type: Number,
      default: 1420,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Portfolio', portfolioSchema);
