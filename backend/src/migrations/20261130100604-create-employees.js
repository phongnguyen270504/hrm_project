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
    await queryInterface.createTable('employees',{
      id: {
                  type: Sequelize.BIGINT,
                  autoIncrement: true,
                  primaryKey: true,
                  allowNull: false
          },
          user_id: {
              type: Sequelize.BIGINT,
              allowNull: true,
              unique: true,
              references:{
                model: 'users',
                key: 'id',
              },
              onUpdate: 'CASCADE',
              onDelete: 'RESTRICT',
          },
          employee_code: {
              type: Sequelize.STRING(30),
              allowNull: false,
              unique: true,
          },
          full_name: {
              type: Sequelize.STRING(100),
              allowNull: false,
          },
          dob:{
              type: Sequelize.DATEONLY,
              allowNull: true,
          },
          phone_number: {
              type: Sequelize.STRING(20),
              allowNull: true,
          },
          address: {
              type: Sequelize.STRING(255),
              allowNull: true,
          },
          hire_date: {
              type: Sequelize.DATEONLY,
              allowNull: true,
          },
            termination_date: {
                type: Sequelize.DATEONLY,
                allowNull: true
            },
          department_id: {
              type: Sequelize.BIGINT,
              allowNull: false,
              references:{
                model: 'departments',
                key: 'id',
              },
              onUpdate: 'CASCADE',
              onDelete: 'RESTRICT',
          },
          position_id: {
              type: Sequelize.BIGINT,
              allowNull: false,
              references:{
                model: 'positions',
                key: 'id',
              },
              onUpdate: 'CASCADE',
              onDelete: 'RESTRICT',
          },
          status: {
              type: Sequelize.ENUM('Active','Inactive'),
              allowNull: false,
          },
           created_at: {
                type: Sequelize.DATE,
                allowNull: false
            },
            updated_at: {
                type: Sequelize.DATE,
                allowNull: false
            }
    })
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.dropTable('employees');
  }
};
