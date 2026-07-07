import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  ForeignKey,
} from 'sequelize';
import sequelize from '../config/database';
import Organization from './organization.model';

/** A job opening posted by an organization. */
class Job extends Model<InferAttributes<Job>, InferCreationAttributes<Job>> {
  declare id: CreationOptional<number>;
  declare organizationId: ForeignKey<Organization['id']>;
  declare title: string;
  declare roleId: CreationOptional<number | null>;
  declare employmentTypeId: CreationOptional<number | null>;
  declare shiftPatternId: CreationOptional<number | null>;
  declare locationId: CreationOptional<number | null>;
  declare description: string;
  declare responsibilities: CreationOptional<string | null>;
  declare openings: CreationOptional<number>;
  declare salaryMin: CreationOptional<number | null>;
  declare salaryMax: CreationOptional<number | null>;
  declare salaryPeriod: CreationOptional<string>;
  declare experience: CreationOptional<string | null>;
  declare education: CreationOptional<string | null>;
  declare genderPreference: CreationOptional<string>;
  declare minAge: CreationOptional<number | null>;
  declare maxAge: CreationOptional<number | null>;
  declare contactNumber: CreationOptional<string | null>;
  declare status: CreationOptional<string>;
  declare positionsFilled: CreationOptional<number>;
  declare views: CreationOptional<number>;
  declare applicantsCount: CreationOptional<number>;
  declare postedAt: CreationOptional<Date>;
  declare closedAt: CreationOptional<Date | null>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Job.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    organizationId: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    roleId: { type: DataTypes.INTEGER, allowNull: true },
    employmentTypeId: { type: DataTypes.INTEGER, allowNull: true },
    shiftPatternId: { type: DataTypes.INTEGER, allowNull: true },
    locationId: { type: DataTypes.INTEGER, allowNull: true },
    description: { type: DataTypes.TEXT, allowNull: false },
    responsibilities: { type: DataTypes.TEXT, allowNull: true },
    openings: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
    salaryMin: { type: DataTypes.INTEGER, allowNull: true },
    salaryMax: { type: DataTypes.INTEGER, allowNull: true },
    salaryPeriod: { type: DataTypes.STRING, allowNull: false, defaultValue: 'monthly' },
    experience: { type: DataTypes.STRING, allowNull: true },
    education: { type: DataTypes.STRING, allowNull: true },
    genderPreference: { type: DataTypes.STRING, allowNull: false, defaultValue: 'any' },
    minAge: { type: DataTypes.INTEGER, allowNull: true },
    maxAge: { type: DataTypes.INTEGER, allowNull: true },
    contactNumber: { type: DataTypes.STRING, allowNull: true },
    status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'open' },
    positionsFilled: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    views: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    applicantsCount: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    postedAt: DataTypes.DATE,
    closedAt: { type: DataTypes.DATE, allowNull: true },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: 'jobs',
    modelName: 'Job',
    underscored: true,
  }
);

export default Job;
