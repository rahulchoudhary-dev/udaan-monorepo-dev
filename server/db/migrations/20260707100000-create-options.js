'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('options', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      group: { type: Sequelize.STRING, allowNull: false },
      value: { type: Sequelize.STRING, allowNull: false },
      label_en: { type: Sequelize.STRING, allowNull: false },
      label_hi: { type: Sequelize.STRING, allowNull: false },
      icon: { type: Sequelize.STRING, allowNull: true },
      sort_order: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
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

    await queryInterface.addIndex('options', ['group']);
    await queryInterface.addConstraint('options', {
      fields: ['group', 'value'],
      type: 'unique',
      name: 'options_group_value_unique',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('options');
  },
};
