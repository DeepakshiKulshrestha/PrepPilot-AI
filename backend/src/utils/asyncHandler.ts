import { NextFunction, Request, Response, RequestHandler } from 'express';

/** Wraps an async route handler and forwards rejected promises to Express error middleware. */
export const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>): RequestHandler =>
  (req, res, next): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
