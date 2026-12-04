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
            return res.status(400).json({ 
                error: 'Tên phòng ban không được để trống', 
                dataBody: {...req.body }
            });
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

const updateDepartment = async (req, res)=>{
    try {
        const departmentId = req.params.id;

        const {departmentName, departmentDescription, departmentLocation} = req.body;

        if(typeof departmentName !== 'string' || departmentName.trim() === '') {
            return res.status(400).json({ 
                error: 'Tên phòng ban không được để trống', 
                dataBody: {...req.body }
            });
        }

        const department = await departmentService.updateDepartment(departmentId, {departmentName, departmentDescription, departmentLocation});

        res.status(200).json({
            message: 'Thông tin phòng ban được cập nhật thành công',
            data: {
                id: department.id,
                name: department.name,
                description: department.description,
                location: department.location,
            }
        });

    } catch (error) {
        console.error(error);
        res.status(error.statusCode || 500).json({ message: error.message || 'Lỗi máy chủ' });
    }
}

const deleteDepartment = async (req, res) => {
    try{
        const departmentId= req.params.id;

        await departmentService.deleteDepartment(departmentId);

        res.status(200).json({
            message: 'Phòng ban đã được xóa thành công',
        });
    }catch(error){
        res.status(error.statusCode || 500).json({ message: error.message || 'Lỗi máy chủ' });
    }
}

module.exports = {
    createDepartment,
    getAllDepartments,
    getDepartmentById,
    updateDepartment,
    deleteDepartment,
};