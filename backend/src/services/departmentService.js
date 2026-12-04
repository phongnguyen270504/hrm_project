const {Department, Employee} = require('../models/index');

const getAllDepartments = async () => {
    const departments = await Department.findAll(
        { 
            attributes: ['id', 'name']
            ,order: [['id', 'ASC']]
        }
    );
    console.log(departments);
    return departments;
}

const createDepartment = async (departmentData) => {
    const {departmentName, departmentDescription, departmentLocation} = departmentData;

    const existingDepartment = await Department.findOne({ where: { name: departmentName } });

    if (existingDepartment) {
        const error = new Error('Phòng ban đã tồn tại');
        error.statusCode = 400;
        throw error;
    }

    const department = await Department.create(
        {
            name: departmentName,
            description: departmentDescription,
            location: departmentLocation,
        }
    );
    return department;
}

const getDepartmentById = async (departmentId) => {
    const department = await Department.findByPk(departmentId);

    if (!department) {
        const error = new Error('Không tìm thấy phòng ban');
        error.statusCode = 404;
        throw error;
    }

    return department;
}

const updateDepartment = async (departmentId, departmentData) => {
    const {departmentName, departmentDescription, departmentLocation} = departmentData;

    const department = await Department.findByPk(departmentId);

    if (!department) {
        const error = new Error('Không tìm thấy phòng ban');
        error.statusCode = 404;
        throw error;
    }

    if(departmentName && departmentName !== department.name)
    {
         const existingDepartment = await Department.findOne({ where: { name: departmentName } });

         if(existingDepartment)
         {
            const error = new Error('Phòng ban đã tồn tại');
            error.statusCode = 400;
            throw error
         }
    }

    department.update({
        name: departmentName ?? department.name,
        description: departmentDescription ?? department.description,
        location: departmentLocation ?? department.location,
    });
    await department.save();

    return department;
}

const deleteDepartment = async (departmentId) => {

    const department = await Department.findByPk(departmentId);

    if (!department) {
        const error = new Error('Không tìm thấy phòng ban');
        error.statusCode = 404;
        throw error;
    }

    const employeeCount= await Employee.count({where:{
        id: departmentId,
    }})

    if(employeeCount>0){
        const error = new Error('Không thể xóa phòng ban vì vẫn còn nhân viên thuộc phòng ban này');
        error.statusCode = 400;
        throw error;
    }

    await department.destroy();

    return true;
}

module.exports = {
    createDepartment,
    getAllDepartments,
    getDepartmentById,
    updateDepartment,
    deleteDepartment,
};