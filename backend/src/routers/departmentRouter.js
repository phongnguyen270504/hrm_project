const express = require('express');
const router= express.Router();

const departmentController = require('../controllers/departmentController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

router.put('/:id', authenticateToken, authorizeRole('HR'), departmentController.updateDepartment);
router.get('/:id', authenticateToken, authorizeRole('HR'), departmentController.getDepartmentById);
router.delete('/:id', authenticateToken, authorizeRole('HR'), departmentController.deleteDepartment);
router.get('/', authenticateToken, authorizeRole('HR'), departmentController.getAllDepartments);
router.post('/', authenticateToken, authorizeRole('HR'), departmentController.createDepartment);

module.exports = router;