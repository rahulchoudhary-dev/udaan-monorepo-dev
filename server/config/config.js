// Sequelize CLI configuration. Reads connection settings from environment
// variables so that no credentials are ever hardcoded. Used by sequelize-cli
// for migrations and seeders (see .sequelizerc).
require('dotenv').config();

const common = {
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  dialect: 'postgres',
};

module.exports = {
  development: {
    ...common,
    database: process.env.DB_NAME || 'udaan_dev',
  },
  test: {
    ...common,
    database: process.env.DB_NAME_TEST || 'udaan_test',
  },
  production: {
    use_env_variable: 'DATABASE_URL',
    dialect: 'postgres',
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
  },
};
