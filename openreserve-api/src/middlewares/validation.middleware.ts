import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { ZodType } from 'zod';
import ValidationError from '../errors/ValidationError.js';

type ValidationSource = 'body' | 'params' | 'query';

export const validate = (schema: ZodType, source: ValidationSource = 'body'): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    const target = req[source];
    const result = schema.safeParse(target);

    if (!result.success) {
      throw new ValidationError(
        'Petición de validación fallada.',
        result.error?.issues.map((issue) => ({
          field: issue.path.join('.') || source,
          message: issue.message,
        })),
      );
    }

    if (source === 'query') {
      Object.assign(req.query, result.data);
    } else {
      req[source] = result.data as typeof req[typeof source];
    }

    return next();
  };
};
