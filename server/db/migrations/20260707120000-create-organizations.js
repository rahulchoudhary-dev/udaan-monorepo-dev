'use strict';

const optionFk = (Sequelize, allowNull, onDelete) => ({
  type: Sequelize.INTEGER,
  allowNull,
  references: { model: 'options', key: 'id' },
  onUpdate: 'CASCADE',
  onDelete,
});

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('organizations', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },

      // Account
      mobile: { type: Sequelize.STRING, allowNull: false },
      whatsapp: { type: Sequelize.STRING, allowNull: true },
      email: { type: Sequelize.STRING, allowNull: true },
      password_hash: { type: Sequelize.STRING, allowNull: true },
      preferred_language: { type: Sequelize.STRING, allowNull: false, defaultValue: 'en' },

      // Organization
      name: { type: Sequelize.STRING, allowNull: false },
      business_category_id: optionFk(Sequelize, false, 'RESTRICT'),
      organization_size_id: optionFk(Sequelize, true, 'SET NULL'),
      year_established: { type: Sequelize.STRING, allowNull: true },
      about: { type: Sequelize.TEXT, allowNull: true },
      website: { type: Sequelize.STRING, allowNull: true },
      logo_name: { type: Sequelize.STRING, allowNull: true },
      premises_photo_name: { type: Sequelize.STRING, allowNull: true },

      // Contact person
      contact_name: { type: Sequelize.STRING, allowNull: false },
      designation_id: optionFk(Sequelize, true, 'SET NULL'),
      contact_number: { type: Sequelize.STRING, allowNull: true },
      contact_email: { type: Sequelize.STRING, allowNull: true },
      preferred_contact_method_id: optionFk(Sequelize, true, 'SET NULL'),
      preferred_timings: { type: Sequelize.STRING, allowNull: true },

      // Hiring
      salary_min: { type: Sequelize.INTEGER, allowNull: true },
      salary_max: { type: Sequelize.INTEGER, allowNull: true },
      other_perks: { type: Sequelize.TEXT, allowNull: true },

      // Verification
      legal_entity_type_id: optionFk(Sequelize, true, 'SET NULL'),
      gstin: { type: Sequelize.STRING, allowNull: true },
      udyam: { type: Sequelize.STRING, allowNull: true },
      pan: { type: Sequelize.STRING, allowNull: true },
      license_number: { type: Sequelize.STRING, allowNull: true },
      authorized_person_name: { type: Sequelize.STRING, allowNull: true },
      id_proof_name: { type: Sequelize.STRING, allowNull: true },

      consent_contact: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
      status: { type: Sequelize.STRING, allowNull: false, defaultValue: 'pending' },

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

    await queryInterface.addIndex('organizations', ['mobile']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('organizations');
  },
};
