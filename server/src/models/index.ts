import sequelize from '../config/database';
import User from './user.model';

// Central model registry. Register new models here and define their
// associations below (e.g. `User.hasMany(Post)`).
const models = {
  User,
};

export { sequelize };
export default models;
