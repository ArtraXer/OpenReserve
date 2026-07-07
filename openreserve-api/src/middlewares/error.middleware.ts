import type { NextFunction, Request, Response } from 'express';
import AppError from '../errors/AppError.js';

export const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction): void => {
    if (err instanceof AppError) {
        res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
        return;
    }

    console.error(err);

    res.status(500).json({
        success: false,
        message: 'Error interno del servidor.',
    });
};
