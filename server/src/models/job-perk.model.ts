import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  ForeignKey,
} from 'sequelize';
import sequelize from '../config/database';
import Job from './job.model';
import Option from './option.model';

/** Links a job to a perk/benefit option. */
class JobPerk extends Model<InferAttributes<JobPerk>, InferCreationAttributes<JobPerk>> {
  declare id: CreationOptional<number>;
  declare jobId: ForeignKey<Job['id']>;
  declare optionId: ForeignKey<Option['id']>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

JobPerk.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    jobId: { type: DataTypes.INTEGER, allowNull: false },
    optionId: { type: DataTypes.INTEGER, allowNull: false },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: 'job_perks',
    modelName: 'JobPerk',
    underscored: true,
  }
);

export default JobPerk;
