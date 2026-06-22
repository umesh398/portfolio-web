const express = require('express');
const router = express.Router();
const { getProjects, getProject, createProject, updateProject, deleteProject } = require('../controllers/projectController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(getProjects) // Public
  .post(protect, createProject);

router.route('/:id')
  .get(getProject) // Public
  .put(protect, updateProject)
  .delete(protect, deleteProject);

module.exports = router;
