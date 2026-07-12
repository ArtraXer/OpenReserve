import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { ZodType } from 'zod';
import ValidationError from '../errors/ValidationError.js';

type ValidationSource = 'body' | 'params' | 'query';

export const validate = (schema: ZodType, source: ValidationSource = 'body'): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      throw new ValidationError(
        'Petición de validación fallada.',
        result.error.issues.map(issue => ({
          field: issue.path.join('.') || source,
          message: issue.message,
        })),
      );
    }

    res.locals[source] = result.data;

    next();
  };
};
