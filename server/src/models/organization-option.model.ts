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
import Option from './option.model';

/** Links an organization to a selected multi-select option (role/type/shift/perk). */
class OrganizationOption extends Model<
  InferAttributes<OrganizationOption>,
  InferCreationAttributes<OrganizationOption>
> {
  declare id: CreationOptional<number>;
  declare organizationId: ForeignKey<Organization['id']>;
  declare optionId: ForeignKey<Option['id']>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

OrganizationOption.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    organizationId: { type: DataTypes.INTEGER, allowNull: false },
    optionId: { type: DataTypes.INTEGER, allowNull: false },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: 'organization_options',
    modelName: 'OrganizationOption',
    underscored: true,
  }
);

export default OrganizationOption;
