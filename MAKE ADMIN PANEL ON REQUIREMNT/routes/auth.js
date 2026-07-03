// Express router instance set kar rahe hain
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Signup Routes
router.get('/signup', authController.getSignup);
router.post('/signup', authController.postSignup);

// Login Routes
router.get('/login', authController.getLogin);
router.post('/login', authController.postLogin);

// Logout Route (Matches root level '/logout' redirect)
router.get('/logout', authController.logout);

module.exports = router;
