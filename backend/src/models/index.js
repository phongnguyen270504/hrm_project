const User = require('./User');
const Position = require('./Position');
const Employee = require('./Employee');
const Department = require('./Department');
const AttendanceRecord = require('./AttendanceRecord');

User.hasOne(Employee, { foreignKey: 'user_id', as: 'employee' });
Employee.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

Position.hasMany(Employee, { foreignKey: 'position_id', as: 'employees' });
Employee.belongsTo(Position, { foreignKey: 'position_id', as: 'position' });

Department.hasMany(Employee, { foreignKey: 'department_id', as: 'employees' });
Employee.belongsTo(Department, { foreignKey: 'department_id', as: 'department' });

Employee.hasMany(AttendanceRecord, { foreignKey: 'employee_id', as: 'attendance_records' });
AttendanceRecord.belongsTo(Employee, { foreignKey: 'employee_id', as: 'employee' });

module.exports = {
    User,
    Position,
    Employee,
    Department,
    AttendanceRecord,
};