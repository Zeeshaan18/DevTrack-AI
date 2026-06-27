const Portfolio = require('../models/Portfolio');

const defaultPortfolioData = {
  personalInfo: {
    headline: 'Senior Full-Stack Engineer & AI Architect',
    location: 'San Francisco, CA (Open to Remote)',
    bio: 'Crafting responsive, high-performance web platforms and AI agent workflows with React 19, Node.js, and modern cloud ecosystems.',
    phone: '+1 (555) 382-9102',
    website: 'https://devtrack.ai/portfolio/alex',
  },
  skills: [
    { category: 'Frontend', items: ['React 19', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'TypeScript'] },
    { category: 'Backend', items: ['Node.js', 'Express.js', 'GraphQL', 'REST APIs', 'JWT Auth', 'WebSockets'] },
    { category: 'Database & Cloud', items: ['MongoDB Atlas', 'PostgreSQL', 'Redis', 'Cloudinary', 'Docker', 'AWS S3'] },
    { category: 'Tools & DevOps', items: ['Git', 'Vite', 'Webpack', 'Jest/Cypress', 'GitHub Actions', 'Vercel'] },
  ],
  education: [
    {
      institution: 'Stanford University',
      degree: 'B.S. in Computer Science',
      field: 'Software Engineering & Artificial Intelligence',
      startYear: '2019',
      endYear: '2023',
    },
  ],
  experience: [
    {
      company: 'Nexus AI Systems',
      position: 'Senior Full Stack Developer',
      duration: '2023 - Present',
      description: 'Architecting distributed real-time dashboard platforms and AI developer assistant tools with high speed processing.',
    },
    {
      company: 'TechPulse Solutions',
      position: 'Frontend Engineer',
      duration: '2021 - 2023',
      description: 'Built scalable web components and responsive design systems serving over 500k monthly active users.',
    },
  ],
  certificates: [
    {
      title: 'MongoDB Certified Developer Associate',
      issuer: 'MongoDB University',
      year: '2024',
      link: 'https://university.mongodb.com',
    },
    {
      title: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      year: '2023',
      link: 'https://aws.amazon.com',
    },
  ],
  socialLinks: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    portfolio: 'https://devtrack.ai',
  },
  viewsCount: 1845,
};

// @desc    Get user portfolio showcase profile
// @route   GET /api/portfolio
// @access  Public / Private
const getPortfolio = async (req, res) => {
  try {
    let portfolio;
    try {
      if (req.user) {
        portfolio = await Portfolio.findOne({ user: req.user._id });
      }
    } catch (err) {}

    if (!portfolio) {
      portfolio = defaultPortfolioData;
    }
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update or create portfolio showcase details
// @route   PUT /api/portfolio
// @access  Private
const updatePortfolio = async (req, res) => {
  try {
    const { personalInfo, skills, education, experience, certificates, socialLinks } = req.body;

    let portfolio;
    try {
      portfolio = await Portfolio.findOne({ user: req.user._id });
      if (!portfolio) {
        portfolio = new Portfolio({ user: req.user._id });
      }

      if (personalInfo) portfolio.personalInfo = { ...portfolio.personalInfo, ...personalInfo };
      if (skills) portfolio.skills = skills;
      if (education) portfolio.education = education;
      if (experience) portfolio.experience = experience;
      if (certificates) portfolio.certificates = certificates;
      if (socialLinks) portfolio.socialLinks = { ...portfolio.socialLinks, ...socialLinks };

      const updated = await portfolio.save();
      return res.json(updated);
    } catch (dbErr) {
      // Fallback update for in-memory object
      if (personalInfo) defaultPortfolioData.personalInfo = { ...defaultPortfolioData.personalInfo, ...personalInfo };
      if (skills) defaultPortfolioData.skills = skills;
      if (education) defaultPortfolioData.education = education;
      if (experience) defaultPortfolioData.experience = experience;
      if (certificates) defaultPortfolioData.certificates = certificates;
      if (socialLinks) defaultPortfolioData.socialLinks = { ...defaultPortfolioData.socialLinks, ...socialLinks };

      return res.json(defaultPortfolioData);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPortfolio,
  updatePortfolio,
};
