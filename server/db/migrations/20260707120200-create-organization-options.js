'use strict';

/**
 * Junction table linking an organization to the multi-select options it chose
 * (hiring roles, employment types, shift patterns, perks) — each a reference
 * to the shared `options` table.
 */
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('organization_options', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      organization_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'organizations', key: 'id' },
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

    await queryInterface.addConstraint('organization_options', {
      fields: ['organization_id', 'option_id'],
      type: 'unique',
      name: 'organization_options_unique',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('organization_options');
  },
};
