const sequelize= require('../config/database');
const {Sequelize, Model, DataTypes}= require('sequelize');

class Position extends Model {

}

Position.init({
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
    },
    {
        sequelize,
        modelName: 'Position',
        tableName: 'positions',
        timestamps: true,
        underscored: true,
    }
);

module.exports = Position;