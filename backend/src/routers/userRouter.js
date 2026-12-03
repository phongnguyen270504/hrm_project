const express = require('express');
const router= express.Router();

const userController = require('../controllers/userController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

router.get('/profile', authenticateToken,authorizeRole('HR'), userController.get_profile);
router.post('/', authenticateToken, authorizeRole('HR'), userController.createUser);

module.exports = router;