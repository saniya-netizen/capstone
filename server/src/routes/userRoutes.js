const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const userController = require('../controllers/userController');

// Get current user profile
router.get('/profile', auth, userController.getProfile);

// Update profile
router.put('/profile', auth, userController.updateProfile);

// Admin: get all users
router.get('/users', auth, adminOnly, userController.getAllUsers);

module.exports = router;
