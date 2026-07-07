'use strict';

const optionFk = (Sequelize) => ({
  type: Sequelize.INTEGER,
  allowNull: true,
  references: { model: 'options', key: 'id' },
  onUpdate: 'CASCADE',
  onDelete: 'SET NULL',
});

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('jobs', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      organization_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'organizations', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      title: { type: Sequelize.STRING, allowNull: false },
      role_id: optionFk(Sequelize),
      employment_type_id: optionFk(Sequelize),
      shift_pattern_id: optionFk(Sequelize),
      location_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'organization_locations', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      description: { type: Sequelize.TEXT, allowNull: false },
      responsibilities: { type: Sequelize.TEXT, allowNull: true },
      openings: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 1 },
      salary_min: { type: Sequelize.INTEGER, allowNull: true },
      salary_max: { type: Sequelize.INTEGER, allowNull: true },
      salary_period: { type: Sequelize.STRING, allowNull: false, defaultValue: 'monthly' },
      experience: { type: Sequelize.STRING, allowNull: true },
      education: { type: Sequelize.STRING, allowNull: true },
      gender_preference: { type: Sequelize.STRING, allowNull: false, defaultValue: 'any' },
      min_age: { type: Sequelize.INTEGER, allowNull: true },
      max_age: { type: Sequelize.INTEGER, allowNull: true },
      contact_number: { type: Sequelize.STRING, allowNull: true },
      status: { type: Sequelize.STRING, allowNull: false, defaultValue: 'open' },
      positions_filled: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      views: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      applicants_count: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      posted_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      closed_at: { type: Sequelize.DATE, allowNull: true },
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

    await queryInterface.addIndex('jobs', ['organization_id']);
    await queryInterface.addIndex('jobs', ['status']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('jobs');
  },
};
