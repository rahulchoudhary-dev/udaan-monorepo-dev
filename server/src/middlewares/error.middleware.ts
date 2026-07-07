import { Request, Response, NextFunction } from 'express';

interface HttpError extends Error {
  status?: number;
}

/** Catch-all for unmatched routes. */
export const notFound = (req: Request, res: Response): void => {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

/** Centralized error handler. Returns a consistent `{ message }` shape. */
export const errorHandler = (
  err: HttpError,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
): void => {
  console.error(err.stack);
  const status = err.status ?? 500;
  res.status(status).json({
    message: err.message || 'Internal Server Error',
  });
};
