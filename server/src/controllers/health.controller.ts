import { Request, Response } from 'express';
import sequelize from '../config/database';

/**
 * Liveness/readiness probe. Verifies the API is up and the database is
 * reachable.
 */
export const healthCheck = async (_req: Request, res: Response): Promise<Response> => {
  try {
    await sequelize.authenticate();
    return res.status(200).json({
      status: 'ok',
      database: 'connected',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return res.status(503).json({
      status: 'error',
      database: 'disconnected',
      message: (error as Error).message,
    });
  }
};
