const Project = require('../models/Project');

// Sample initial mock projects for instant rich data experience
const initialMockProjects = [
  {
    _id: 'proj-1',
    title: 'DevForge AI Agent Studio',
    description: 'An autonomous pair-programming suite with reactive UI state inspect and AST-level refactoring tools.',
    technologies: ['React 19', 'Node.js', 'TypeScript', 'Tailwind CSS', 'WebSockets'],
    githubLink: 'https://github.com/example/devforge-ai',
    liveDemo: 'https://devforge.example.com',
    screenshot: { url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80' },
    featured: true,
    views: 840,
    createdAt: new Date(),
  },
  {
    _id: 'proj-2',
    title: 'CloudPulse Analytics Engine',
    description: 'Real-time infrastructure monitoring platform rendering multi-region server metrics and log telemetry.',
    technologies: ['React 19', 'Express', 'MongoDB', 'Recharts', 'Docker'],
    githubLink: 'https://github.com/example/cloudpulse',
    liveDemo: 'https://cloudpulse.example.com',
    screenshot: { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80' },
    featured: true,
    views: 620,
    createdAt: new Date(),
  },
];

// @desc    Get all projects for logged in user (or public list with search query)
// @route   GET /api/projects
// @access  Public / Private
const getProjects = async (req, res) => {
  try {
    const search = req.query.search
      ? {
          $or: [
            { title: { $regex: req.query.search, $options: 'i' } },
            { description: { $regex: req.query.search, $options: 'i' } },
            { technologies: { $in: [new RegExp(req.query.search, 'i')] } },
          ],
        }
      : {};

    let projects = [];
    try {
      projects = await Project.find({ ...search }).sort({ createdAt: -1 });
    } catch (dbErr) {
      console.log('Project DB lookup fallback to in-memory list');
    }

    if (projects.length === 0 && !req.query.search) {
      projects = initialMockProjects;
    } else if (req.query.search && projects.length === 0) {
      const query = req.query.search.toLowerCase();
      projects = initialMockProjects.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.technologies.some((t) => t.toLowerCase().includes(query))
      );
    }

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new project
// @route   POST /api/projects
// @access  Private
const createProject = async (req, res) => {
  try {
    const { title, description, technologies, githubLink, liveDemo, screenshotUrl, featured } = req.body;

    const parsedTechs = typeof technologies === 'string'
      ? technologies.split(',').map((t) => t.trim()).filter(Boolean)
      : technologies || [];

    let screenshot = {
      url: screenshotUrl || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    };

    if (req.file) {
      screenshot.url = `/uploads/${req.file.filename}`;
    }

    let project;
    try {
      project = await Project.create({
        user: req.user._id,
        title,
        description,
        technologies: parsedTechs,
        githubLink: githubLink || '',
        liveDemo: liveDemo || '',
        screenshot,
        featured: featured === 'true' || featured === true,
      });
    } catch (err) {
      project = {
        _id: 'proj-' + Date.now(),
        user: req.user._id,
        title,
        description,
        technologies: parsedTechs,
        githubLink,
        liveDemo,
        screenshot,
        featured: Boolean(featured),
        createdAt: new Date(),
      };
      initialMockProjects.unshift(project);
    }

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private
const updateProject = async (req, res) => {
  try {
    const { title, description, technologies, githubLink, liveDemo, featured, screenshotUrl } = req.body;

    let project;
    try {
      project = await Project.findById(req.params.id);
    } catch (e) {}

    if (!project) {
      const idx = initialMockProjects.findIndex((p) => p._id === req.params.id);
      if (idx !== -1) {
        initialMockProjects[idx] = {
          ...initialMockProjects[idx],
          title: title || initialMockProjects[idx].title,
          description: description || initialMockProjects[idx].description,
          githubLink: githubLink !== undefined ? githubLink : initialMockProjects[idx].githubLink,
          liveDemo: liveDemo !== undefined ? liveDemo : initialMockProjects[idx].liveDemo,
          featured: featured !== undefined ? Boolean(featured) : initialMockProjects[idx].featured,
        };
        return res.json(initialMockProjects[idx]);
      }
    }

    if (project) {
      project.title = title || project.title;
      project.description = description || project.description;
      if (technologies) {
        project.technologies = typeof technologies === 'string'
          ? technologies.split(',').map((t) => t.trim())
          : technologies;
      }
      if (githubLink !== undefined) project.githubLink = githubLink;
      if (liveDemo !== undefined) project.liveDemo = liveDemo;
      if (featured !== undefined) project.featured = featured;
      if (screenshotUrl) project.screenshot.url = screenshotUrl;
      if (req.file) project.screenshot.url = `/uploads/${req.file.filename}`;

      const updatedProject = await project.save();
      return res.json(updatedProject);
    }

    res.status(404).json({ message: 'Project not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private
const deleteProject = async (req, res) => {
  try {
    try {
      const project = await Project.findById(req.params.id);
      if (project) {
        await project.deleteOne();
        return res.json({ message: 'Project removed successfully' });
      }
    } catch (e) {}

    const idx = initialMockProjects.findIndex((p) => p._id === req.params.id);
    if (idx !== -1) {
      initialMockProjects.splice(idx, 1);
      return res.json({ message: 'Project removed successfully' });
    }

    res.status(404).json({ message: 'Project not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
};
