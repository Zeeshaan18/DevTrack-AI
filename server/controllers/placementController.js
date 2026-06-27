const Placement = require('../models/Placement');

const mockPlacements = [
  {
    _id: 'place-1',
    company: 'Stripe',
    position: 'Full Stack Engineer',
    appliedDate: new Date(Date.now() - 86400000 * 12),
    interviewDate: new Date(Date.now() + 86400000 * 3),
    status: 'Interview',
    location: 'San Francisco, CA (Hybrid)',
    salaryRange: '$165,000 - $190,000',
    notes: 'System design round scheduled with engineering manager.',
  },
  {
    _id: 'place-2',
    company: 'Vercel',
    position: 'Senior Frontend Architect',
    appliedDate: new Date(Date.now() - 86400000 * 20),
    interviewDate: new Date(Date.now() - 86400000 * 2),
    status: 'Offer',
    location: 'Remote',
    salaryRange: '$175,000 - $200,000',
    notes: 'Received competitive offer letter with equity options.',
  },
  {
    _id: 'place-3',
    company: 'OpenAI',
    position: 'Member of Technical Staff',
    appliedDate: new Date(Date.now() - 86400000 * 5),
    status: 'Screening',
    location: 'San Francisco, CA',
    salaryRange: '$210,000 - $250,000',
    notes: 'Recruiter phone screening completed.',
  },
  {
    _id: 'place-4',
    company: 'Airbnb',
    position: 'Staff Software Engineer',
    appliedDate: new Date(Date.now() - 86400000 * 2),
    status: 'Applied',
    location: 'Remote',
    salaryRange: '$180,000 - $210,000',
    notes: 'Submitted customized resume and portfolio link.',
  },
];

// @desc    Get placement applications for logged user
// @route   GET /api/placements
// @access  Private
const getPlacements = async (req, res) => {
  try {
    let placements = [];
    try {
      placements = await Placement.find({ user: req.user._id }).sort({ createdAt: -1 });
    } catch (err) {}

    if (placements.length === 0) {
      placements = mockPlacements;
    }
    res.json(placements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create job application record
// @route   POST /api/placements
// @access  Private
const createPlacement = async (req, res) => {
  try {
    const { company, position, appliedDate, interviewDate, status, location, salaryRange, notes } = req.body;

    let placement;
    try {
      placement = await Placement.create({
        user: req.user._id,
        company,
        position,
        appliedDate: appliedDate || Date.now(),
        interviewDate: interviewDate || null,
        status: status || 'Applied',
        location: location || 'Remote',
        salaryRange: salaryRange || '$120k - $150k',
        notes: notes || '',
      });
    } catch (dbErr) {
      placement = {
        _id: 'place-' + Date.now(),
        company,
        position,
        appliedDate: appliedDate || new Date(),
        interviewDate: interviewDate ? new Date(interviewDate) : null,
        status: status || 'Applied',
        location: location || 'Remote',
        salaryRange: salaryRange || '$120k - $150k',
        notes: notes || '',
      };
      mockPlacements.unshift(placement);
    }

    res.status(201).json(placement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update application status or details
// @route   PUT /api/placements/:id
// @access  Private
const updatePlacement = async (req, res) => {
  try {
    const { company, position, status, interviewDate, salaryRange, notes } = req.body;

    let placement;
    try {
      placement = await Placement.findById(req.params.id);
    } catch (e) {}

    if (!placement) {
      const idx = mockPlacements.findIndex((p) => p._id === req.params.id);
      if (idx !== -1) {
        mockPlacements[idx] = {
          ...mockPlacements[idx],
          company: company || mockPlacements[idx].company,
          position: position || mockPlacements[idx].position,
          status: status || mockPlacements[idx].status,
          interviewDate: interviewDate ? new Date(interviewDate) : mockPlacements[idx].interviewDate,
          salaryRange: salaryRange || mockPlacements[idx].salaryRange,
          notes: notes !== undefined ? notes : mockPlacements[idx].notes,
        };
        return res.json(mockPlacements[idx]);
      }
    }

    if (placement) {
      if (company) placement.company = company;
      if (position) placement.position = position;
      if (status) placement.status = status;
      if (interviewDate) placement.interviewDate = interviewDate;
      if (salaryRange) placement.salaryRange = salaryRange;
      if (notes !== undefined) placement.notes = notes;

      const updated = await placement.save();
      return res.json(updated);
    }

    res.status(404).json({ message: 'Placement application not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete placement record
// @route   DELETE /api/placements/:id
// @access  Private
const deletePlacement = async (req, res) => {
  try {
    try {
      const placement = await Placement.findById(req.params.id);
      if (placement) {
        await placement.deleteOne();
        return res.json({ message: 'Application removed successfully' });
      }
    } catch (e) {}

    const idx = mockPlacements.findIndex((p) => p._id === req.params.id);
    if (idx !== -1) {
      mockPlacements.splice(idx, 1);
      return res.json({ message: 'Application removed successfully' });
    }

    res.status(404).json({ message: 'Application record not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPlacements,
  createPlacement,
  updatePlacement,
  deletePlacement,
};
