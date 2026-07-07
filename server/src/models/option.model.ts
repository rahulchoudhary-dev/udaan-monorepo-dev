import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
} from 'sequelize';
import sequelize from '../config/database';

/**
 * A single lookup/reference value used to populate dropdowns and choice lists
 * in the app (business categories, org sizes, roles, perks, etc.). Rows are
 * grouped by the `group` discriminator.
 */
class Option extends Model<InferAttributes<Option>, InferCreationAttributes<Option>> {
  declare id: CreationOptional<number>;
  declare group: string;
  declare value: string;
  declare labelEn: string;
  declare labelHi: string;
  declare icon: CreationOptional<string | null>;
  declare sortOrder: CreationOptional<number>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Option.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    group: { type: DataTypes.STRING, allowNull: false },
    value: { type: DataTypes.STRING, allowNull: false },
    labelEn: { type: DataTypes.STRING, allowNull: false },
    labelHi: { type: DataTypes.STRING, allowNull: false },
    icon: { type: DataTypes.STRING, allowNull: true },
    sortOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: 'options',
    modelName: 'Option',
    underscored: true,
  }
);

export default Option;
