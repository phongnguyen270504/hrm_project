const departmentService = require('../services/departmentService');

const getAllDepartments = async (req, res) => {
    try {
        const departments = await departmentService.getAllDepartments();
        res.status(200).json({
            message: 'Lấy danh sách phòng ban thành công',
            data: departments.map(department => {
                return {
                    id: department.id,
                    departmentName: department.name,
                }}),
            });
    } catch (error) {
        res.status(error.statusCode || 500).json({ error: error.message });
    }
};

const getDepartmentById = async (req, res) => {
    try {
        const departmentId = req.params.id;
        const department = await departmentService.getDepartmentById(departmentId);
        res.status(200).json({
            message: 'Lấy thông tin phòng ban thành công',
            data: {
                id: department.id,
                name: department.name,
                description: department.description,
                location: department.location,
            }
        });
    } catch (error) {
        res.status(error.statusCode || 500).json({ error: error.message });
    }
};

const createDepartment = async (req, res) => {
    try {
        const {departmentName, departmentDescription, departmentLocation} = req.body;
        if(typeof departmentName !== 'string' || departmentName.trim() === ''){
            return res.status(400).json({ error: 'Tên phòng ban không được để trống' });
        }

        const department = await departmentService.createDepartment({departmentName, departmentDescription, departmentLocation});

        res.status(201).json({
            message: 'Phòng ban được tạo thành công',
            data: {
                id: department.id,
                name: department.name,
                description: department.description,
                location: department.location,
            }
        });
    } catch (error) {
        res.status(error.statusCode || 500).json({ error: error.message });
    }
}

module.exports = {
    createDepartment,
    getAllDepartments,
    getDepartmentById,
};