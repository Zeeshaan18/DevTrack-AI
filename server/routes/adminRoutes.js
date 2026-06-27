const express = require('express');
const router = express.Router();
const { getUsers, deleteUser, getSystemStats } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/users', protect, adminOnly, getUsers);
router.delete('/users/:id', protect, adminOnly, deleteUser);
router.get('/stats', protect, adminOnly, getSystemStats);

module.exports = router;
