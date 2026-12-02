const sequelize = require('../config/database');
const {Sequelize, DataTypes, Model } = require('sequelize');

class User extends Model {}

User.init({
    id:{
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    email:{
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        validate:{
            isEmail: true,
            notEmpty:true,
        }
    },
    password_hash:{
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    role:{
        type: DataTypes.ENUM('HR','Employee'),
        allowNull: false,
    },
    status:{
        type: DataTypes.ENUM('Active','Inactive'),
        allowNull: false,
        defaultValue: 'Active',
    }

},{
    sequelize,
    modelName: 'User',
    tableName: 'users',
    timestamps: true,
    underscored: true,
},
);

module.exports = User;