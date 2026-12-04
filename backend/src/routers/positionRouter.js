const express = require('express');
const router= express.Router();

const positionController = require('../controllers/positionController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

router.get('/:id', authenticateToken,authorizeRole('HR'),positionController.getPositionById);
router.put('/:id',authenticateToken,authorizeRole('HR'),positionController.updatePosition);
router.post('/', authenticateToken, authorizeRole('HR'), positionController.createPosition);
router.get('/', authenticateToken, authorizeRole('HR'), positionController.getAllPositions);

module.exports = router;