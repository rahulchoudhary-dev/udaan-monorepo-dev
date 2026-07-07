import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
} from 'sequelize';
import sequelize from '../config/database';

/** A registered employer / organization (the demand side of the platform). */
class Organization extends Model<
  InferAttributes<Organization>,
  InferCreationAttributes<Organization>
> {
  declare id: CreationOptional<number>;

  // Account
  declare mobile: string;
  declare whatsapp: CreationOptional<string | null>;
  declare email: CreationOptional<string | null>;
  declare passwordHash: CreationOptional<string | null>;
  declare preferredLanguage: CreationOptional<string>;

  // Organization
  declare name: string;
  declare businessCategoryId: number;
  declare organizationSizeId: CreationOptional<number | null>;
  declare yearEstablished: CreationOptional<string | null>;
  declare about: CreationOptional<string | null>;
  declare website: CreationOptional<string | null>;
  declare logoName: CreationOptional<string | null>;
  declare premisesPhotoName: CreationOptional<string | null>;

  // Contact person
  declare contactName: string;
  declare designationId: CreationOptional<number | null>;
  declare contactNumber: CreationOptional<string | null>;
  declare contactEmail: CreationOptional<string | null>;
  declare preferredContactMethodId: CreationOptional<number | null>;
  declare preferredTimings: CreationOptional<string | null>;

  // Hiring
  declare salaryMin: CreationOptional<number | null>;
  declare salaryMax: CreationOptional<number | null>;
  declare otherPerks: CreationOptional<string | null>;

  // Verification
  declare legalEntityTypeId: CreationOptional<number | null>;
  declare gstin: CreationOptional<string | null>;
  declare udyam: CreationOptional<string | null>;
  declare pan: CreationOptional<string | null>;
  declare licenseNumber: CreationOptional<string | null>;
  declare authorizedPersonName: CreationOptional<string | null>;
  declare idProofName: CreationOptional<string | null>;

  declare consentContact: CreationOptional<boolean>;
  declare status: CreationOptional<string>;

  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Organization.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    mobile: { type: DataTypes.STRING, allowNull: false },
    whatsapp: { type: DataTypes.STRING, allowNull: true },
    email: { type: DataTypes.STRING, allowNull: true },
    passwordHash: { type: DataTypes.STRING, allowNull: true },
    preferredLanguage: { type: DataTypes.STRING, allowNull: false, defaultValue: 'en' },

    name: { type: DataTypes.STRING, allowNull: false },
    businessCategoryId: { type: DataTypes.INTEGER, allowNull: false },
    organizationSizeId: { type: DataTypes.INTEGER, allowNull: true },
    yearEstablished: { type: DataTypes.STRING, allowNull: true },
    about: { type: DataTypes.TEXT, allowNull: true },
    website: { type: DataTypes.STRING, allowNull: true },
    logoName: { type: DataTypes.STRING, allowNull: true },
    premisesPhotoName: { type: DataTypes.STRING, allowNull: true },

    contactName: { type: DataTypes.STRING, allowNull: false },
    designationId: { type: DataTypes.INTEGER, allowNull: true },
    contactNumber: { type: DataTypes.STRING, allowNull: true },
    contactEmail: { type: DataTypes.STRING, allowNull: true },
    preferredContactMethodId: { type: DataTypes.INTEGER, allowNull: true },
    preferredTimings: { type: DataTypes.STRING, allowNull: true },

    salaryMin: { type: DataTypes.INTEGER, allowNull: true },
    salaryMax: { type: DataTypes.INTEGER, allowNull: true },
    otherPerks: { type: DataTypes.TEXT, allowNull: true },

    legalEntityTypeId: { type: DataTypes.INTEGER, allowNull: true },
    gstin: { type: DataTypes.STRING, allowNull: true },
    udyam: { type: DataTypes.STRING, allowNull: true },
    pan: { type: DataTypes.STRING, allowNull: true },
    licenseNumber: { type: DataTypes.STRING, allowNull: true },
    authorizedPersonName: { type: DataTypes.STRING, allowNull: true },
    idProofName: { type: DataTypes.STRING, allowNull: true },

    consentContact: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'pending' },

    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: 'organizations',
    modelName: 'Organization',
    underscored: true,
  }
);

export default Organization;
