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
    await queryInterface.createTable('departments', {
      id: {
                  type: Sequelize.BIGINT,
                  autoIncrement: true,
                  primaryKey: true,
                  allowNull: false
              },
              name: {
                  type: Sequelize.STRING(100),
                  allowNull: false,
                  unique: true,
              },
              description: {
                  type: Sequelize.STRING(255),
                  allowNull: true,
              },
              location: {
                  type: Sequelize.STRING(100),
                  allowNull: true,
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
    await queryInterface.dropTable('departments');
  }
};
