import sequelize from '../config/database';
import User from './user.model';
import Option from './option.model';
import State from './state.model';
import District from './district.model';
import Organization from './organization.model';
import OrganizationLocation from './organization-location.model';
import OrganizationOption from './organization-option.model';
import Job from './job.model';
import JobPerk from './job-perk.model';

// Location associations
State.hasMany(District, { foreignKey: 'stateId', as: 'districts' });
District.belongsTo(State, { foreignKey: 'stateId', as: 'state' });

// Organization associations
Organization.hasMany(OrganizationLocation, {
  foreignKey: 'organizationId',
  as: 'locations',
});
OrganizationLocation.belongsTo(Organization, { foreignKey: 'organizationId', as: 'organization' });

Organization.hasMany(OrganizationOption, { foreignKey: 'organizationId', as: 'selectedOptions' });
OrganizationOption.belongsTo(Organization, { foreignKey: 'organizationId', as: 'organization' });
OrganizationOption.belongsTo(Option, { foreignKey: 'optionId', as: 'option' });

// Single-select option references
Organization.belongsTo(Option, { foreignKey: 'businessCategoryId', as: 'businessCategory' });
Organization.belongsTo(Option, { foreignKey: 'organizationSizeId', as: 'organizationSize' });
Organization.belongsTo(Option, { foreignKey: 'designationId', as: 'designation' });
Organization.belongsTo(Option, { foreignKey: 'preferredContactMethodId', as: 'preferredContactMethod' });
Organization.belongsTo(Option, { foreignKey: 'legalEntityTypeId', as: 'legalEntityType' });
OrganizationLocation.belongsTo(State, { foreignKey: 'stateId', as: 'state' });
OrganizationLocation.belongsTo(District, { foreignKey: 'districtId', as: 'district' });

// Job associations
Organization.hasMany(Job, { foreignKey: 'organizationId', as: 'jobs' });
Job.belongsTo(Organization, { foreignKey: 'organizationId', as: 'organization' });
Job.belongsTo(Option, { foreignKey: 'roleId', as: 'role' });
Job.belongsTo(Option, { foreignKey: 'employmentTypeId', as: 'employmentType' });
Job.belongsTo(Option, { foreignKey: 'shiftPatternId', as: 'shiftPattern' });
Job.belongsTo(OrganizationLocation, { foreignKey: 'locationId', as: 'location' });
Job.hasMany(JobPerk, { foreignKey: 'jobId', as: 'jobPerks' });
JobPerk.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });
JobPerk.belongsTo(Option, { foreignKey: 'optionId', as: 'option' });

const models = {
  User,
  Option,
  State,
  District,
  Organization,
  OrganizationLocation,
  OrganizationOption,
  Job,
  JobPerk,
};

export {
  sequelize,
  User,
  Option,
  State,
  District,
  Organization,
  OrganizationLocation,
  OrganizationOption,
  Job,
  JobPerk,
};
export default models;
