'use strict';

/** Perks/benefits attached to a specific job — references the shared options table. */
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('job_perks', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      job_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'jobs', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      option_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'options', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    await queryInterface.addConstraint('job_perks', {
      fields: ['job_id', 'option_id'],
      type: 'unique',
      name: 'job_perks_unique',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('job_perks');
  },
};
