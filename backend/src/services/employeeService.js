const {Employee,Department,Position} = require('../models/index');

const createEmployee = async (employeeData) => {

    const {employeeCode,fullName,dob,phone,address, hireDate, terminationDate, departmentId, positionId} = employeeData;

    const department = await Department.findByPk(departmentId);
    
    if(!department){
       const error = new Error('Không tìm thấy phòng ban');
       error.statusCode = 404;
       throw error;
    }

    const position = await Position.findByPk(positionId);
    if(!position){
        const error = new Error('Không tìm thấy vị trí');
        error.statusCode = 404;
        throw error;
    }

    const employee = await Employee.create(
        {
            employee_code: employeeCode,
            full_name: fullName,
            dob: dob,
            phone_number: phone,
            address: address,
            hire_date: hireDate,
            termination_date: terminationDate,
            department_id: departmentId,
            position_id: positionId,
        }
    );

    return employee;
}

module.exports = {
    createEmployee,
};