import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const {
  DB_NAME,
  DB_USER,
  DB_PASSWORD,
  DB_HOST,
  DB_PORT,
  DATABASE_URL,
  NODE_ENV,
} = process.env;

const logging = NODE_ENV === 'development' ? console.log : false;

// Prefer a full connection string when provided (typical in production),
// otherwise fall back to discrete environment variables for local dev.
const sequelize = DATABASE_URL
  ? new Sequelize(DATABASE_URL, {
      dialect: 'postgres',
      logging,
      dialectOptions:
        NODE_ENV === 'production'
          ? { ssl: { require: true, rejectUnauthorized: false } }
          : {},
    })
  : new Sequelize(DB_NAME ?? 'udaan_dev', DB_USER ?? 'postgres', DB_PASSWORD, {
      host: DB_HOST ?? 'localhost',
      port: Number(DB_PORT) || 5432,
      dialect: 'postgres',
      logging,
    });

export default sequelize;
