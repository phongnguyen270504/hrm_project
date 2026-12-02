const sequelize= require('../config/database');
const {Sequelize, Model, DataTypes}= require('sequelize');

class AttendanceRecord extends Model {

}

AttendanceRecord.init({
     id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
    employee_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
    },
    work_date:{
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    check_in: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    check_out: {
        type: DataTypes.DATE,
        allowNull: true,
    },
},{
     sequelize,
        modelName: 'AttendanceRecord',
        tableName: 'attendance_records',
        timestamps: true,
        underscored: true,
})

module.exports = AttendanceRecord;