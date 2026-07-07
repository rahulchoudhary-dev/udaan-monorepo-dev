# Udaan — Server

Backend API for Udaan. Built with **Express 5**, **Sequelize 6** (PostgreSQL), and **TypeScript**.

## Requirements

- Node.js 20+
- PostgreSQL 13+

## Setup

```bash
cd server
npm install
cp .env.example .env   # then edit values to match your local PostgreSQL
```

Create the database referenced by `DB_NAME` (default `udaan_dev`):

```bash
createdb udaan_dev
```

## Environment variables

| Variable        | Description                                              | Default      |
| --------------- | -------------------------------------------------------- | ------------ |
| `NODE_ENV`      | `development` \| `test` \| `production`                  | `development`|
| `PORT`          | HTTP port                                                | `5000`       |
| `DB_HOST`       | PostgreSQL host                                          | `localhost`  |
| `DB_PORT`       | PostgreSQL port                                          | `5432`       |
| `DB_NAME`       | Database name (development)                              | `udaan_dev`  |
| `DB_NAME_TEST`  | Database name (test)                                     | `udaan_test` |
| `DB_USER`       | PostgreSQL user                                          | `postgres`   |
| `DB_PASSWORD`   | PostgreSQL password                                      | `postgres`   |
| `DATABASE_URL`  | Full connection string; takes precedence in production   | —            |

## Scripts

| Command                       | Description                                        |
| ----------------------------- | -------------------------------------------------- |
| `npm run dev`                 | Start the dev server with hot reload (nodemon)     |
| `npm run build`               | Compile TypeScript to `dist/`                      |
| `npm start`                   | Run the compiled server (`dist/server.js`)         |
| `npm run db:migrate`          | Run pending migrations                             |
| `npm run db:migrate:undo`     | Revert the last migration                          |
| `npm run db:seed`             | Run all seeders                                    |
| `npm run migration:generate`  | Scaffold a migration, e.g. `... -- create-users`   |
| `npm run seed:generate`       | Scaffold a seeder, e.g. `... -- demo-users`        |

## Project structure

```
server/
├── config/config.js        # Sequelize CLI config (reads from env)
├── db/
│   ├── migrations/         # CLI-generated migrations
│   └── seeders/            # CLI-generated seeders
├── src/
│   ├── config/database.ts  # Runtime Sequelize instance
│   ├── models/             # TypeScript models + registry
│   ├── controllers/        # Request handlers
│   ├── routes/             # Route definitions
│   ├── middlewares/        # Error handling, etc.
│   ├── app.ts              # Express app (middleware + routes)
│   └── server.ts           # Entry point (DB connect + listen)
├── .sequelizerc            # Points the CLI at config/db paths
├── nodemon.json
└── tsconfig.json
```

## Health check

Once running: `GET http://localhost:5000/api/health` → `{ status, database, timestamp }`.
