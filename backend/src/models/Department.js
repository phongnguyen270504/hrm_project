const sequelize= require('../config/database');
const {Sequelize, Model, DataTypes}= require('sequelize');

class Department extends Model {

}

Department.init(
    {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
        },
        description: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        location: {
            type: DataTypes.STRING(100),
            allowNull: true,
        } 
    },
    {
        sequelize,
        modelName: 'Department',
        tableName: 'departments',
        timestamps: true,
        underscored: true,
    }
);

module.exports = Department;