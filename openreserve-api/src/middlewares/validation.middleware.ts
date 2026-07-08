import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { ZodType } from 'zod';

type ValidationSource = 'body' | 'params' | 'query';

export const validate = (schema: ZodType, source: ValidationSource = 'body'): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    const target = req[source];
    const result = schema.safeParse(target);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: 'Petición de validación fallada.',
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join('.') || source,
          message: issue.message,
        })),
      });
    }

    req[source] = result.data as typeof req[typeof source];
    return next();
  };
};
