'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.createTable('users', {id:{
            type: Sequelize.BIGINT,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        email:{
            type: Sequelize.STRING(255),
            allowNull: false,
            unique: true,
            validate:{
                isEmail: true,
                notEmpty:true,
            }
        },
        password_hash:{
            type: Sequelize.STRING(255),
            allowNull: false,
        },
        role:{
            type: Sequelize.ENUM('HR','Employee'),
            allowNull: false,
        },
        status:{
            type: Sequelize.ENUM('Active','Inactive'),
            allowNull: false,
            defaultValue: 'Active',
        }, created_at: {
                type: Sequelize.DATE,
                allowNull: false
            },
            updated_at: {
                type: Sequelize.DATE,
                allowNull: false
            }})
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.dropTable('users');
  }
};
