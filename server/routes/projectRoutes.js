const express = require('express');
const router = express.Router();
const { getProjects, createProject, updateProject, deleteProject } = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { projectValidation } = require('../middleware/validationMiddleware');

router.route('/')
  .get(getProjects)
  .post(protect, upload.single('screenshot'), projectValidation, createProject);

router.route('/:id')
  .put(protect, upload.single('screenshot'), updateProject)
  .delete(protect, deleteProject);

module.exports = router;
