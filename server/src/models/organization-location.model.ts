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

/** A branch / premises address belonging to an organization. */
class OrganizationLocation extends Model<
  InferAttributes<OrganizationLocation>,
  InferCreationAttributes<OrganizationLocation>
> {
  declare id: CreationOptional<number>;
  declare organizationId: ForeignKey<Organization['id']>;
  declare address: string;
  declare stateId: CreationOptional<number | null>;
  declare districtId: CreationOptional<number | null>;
  declare city: CreationOptional<string | null>;
  declare area: CreationOptional<string | null>;
  declare pincode: CreationOptional<string | null>;
  declare isPrimary: CreationOptional<boolean>;
  declare sortOrder: CreationOptional<number>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

OrganizationLocation.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    organizationId: { type: DataTypes.INTEGER, allowNull: false },
    address: { type: DataTypes.TEXT, allowNull: false },
    stateId: { type: DataTypes.INTEGER, allowNull: true },
    districtId: { type: DataTypes.INTEGER, allowNull: true },
    city: { type: DataTypes.STRING, allowNull: true },
    area: { type: DataTypes.STRING, allowNull: true },
    pincode: { type: DataTypes.STRING, allowNull: true },
    isPrimary: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    sortOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: 'organization_locations',
    modelName: 'OrganizationLocation',
    underscored: true,
  }
);

export default OrganizationLocation;
