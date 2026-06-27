import { RequestHandler } from 'express';
import { ZodError, ZodSchema } from 'zod';
import { ApiError } from '../utils/ApiError';

type Source = 'body' | 'query' | 'params';

/** Validates a request segment against a Zod schema and replaces it with parsed data. */
export const validate =
  (schema: ZodSchema, source: Source = 'body'): RequestHandler =>
  (req, _res, next) => {
    try {
      const parsed = schema.parse(req[source]);
      // Reassign so downstream handlers get the coerced/normalized data.
      Object.assign(req[source] as object, parsed);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors: Record<string, string[]> = {};
        for (const issue of error.issues) {
          const key = issue.path.join('.') || 'root';
          errors[key] = errors[key] ? [...errors[key], issue.message] : [issue.message];
        }
        throw ApiError.badRequest('Validation failed', errors);
      }
      throw error;
    }
  };
