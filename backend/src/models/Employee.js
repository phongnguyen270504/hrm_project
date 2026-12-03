const sequelize= require('../config/database');
const {Sequelize, Model, DataTypes}= require('sequelize');

class Employee extends Model {

}

Employee.init({
     id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
    },
    user_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
        unique: true,
    },
    employee_code: {
        type: DataTypes.STRING(30),
        allowNull: false,
        unique: true,
    },
    full_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    dob:{
        type: DataTypes.DATEONLY,
        allowNull: true,
    },
    phone_number: {
        type: DataTypes.STRING(20),
        allowNull: true,
    },
    address: {
        type: DataTypes.STRING(255),
        allowNull: true,
    },
    hire_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
    },
    termination_date: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },
    department_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
    },
    position_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM('Active','Inactive'),
        allowNull: false,
    }
},{
     sequelize,
        modelName: 'Employee',
        tableName: 'employees',
        timestamps: true,
        underscored: true,
});

module.exports = Employee;