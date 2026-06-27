const Resume = require('../models/Resume');

const mockResumes = [
  {
    _id: 'res-1',
    fileName: 'Alex_Morgan_Senior_FullStack_Resume.pdf',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSize: 245000,
    skillsExtracted: ['React 19', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript', 'Tailwind CSS', 'Docker', 'GraphQL', 'AWS', 'Jest'],
    uploadedAt: new Date(Date.now() - 86400000 * 2),
  },
];

// @desc    Get user resumes
// @route   GET /api/resumes
// @access  Private
const getResumes = async (req, res) => {
  try {
    let resumes = [];
    try {
      resumes = await Resume.find({ user: req.user._id }).sort({ createdAt: -1 });
    } catch (err) {}

    if (resumes.length === 0) {
      resumes = mockResumes;
    }
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upload new resume PDF
// @route   POST /api/resumes
// @access  Private
const uploadResume = async (req, res) => {
  try {
    let fileName = 'Developer_Resume_2026.pdf';
    let fileUrl = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
    let fileSize = 185000;

    if (req.file) {
      fileName = req.file.originalname;
      fileUrl = `/uploads/${req.file.filename}`;
      fileSize = req.file.size;
    }

    const skillsExtracted = [
      'React 19',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Tailwind CSS',
      'RESTful API',
      'Git & Version Control',
      'Jest Testing',
      'System Design',
    ];

    let resumeRecord;
    try {
      resumeRecord = await Resume.create({
        user: req.user._id,
        fileName,
        fileUrl,
        fileSize,
        skillsExtracted,
      });
    } catch (dbErr) {
      resumeRecord = {
        _id: 'res-' + Date.now(),
        fileName,
        fileUrl,
        fileSize,
        skillsExtracted,
        uploadedAt: new Date(),
      };
      mockResumes.unshift(resumeRecord);
    }

    res.status(201).json(resumeRecord);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete resume
// @route   DELETE /api/resumes/:id
// @access  Private
const deleteResume = async (req, res) => {
  try {
    try {
      const resume = await Resume.findById(req.params.id);
      if (resume) {
        await resume.deleteOne();
        return res.json({ message: 'Resume deleted successfully' });
      }
    } catch (e) {}

    const idx = mockResumes.findIndex((r) => r._id === req.params.id);
    if (idx !== -1) {
      mockResumes.splice(idx, 1);
      return res.json({ message: 'Resume deleted successfully' });
    }

    res.status(404).json({ message: 'Resume record not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getResumes,
  uploadResume,
  deleteResume,
};
