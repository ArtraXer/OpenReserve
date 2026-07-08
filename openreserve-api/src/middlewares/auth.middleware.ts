import type { Request, Response, NextFunction, RequestHandler } from "express";
import type { Role } from '@prisma/client';

import jwtService from '../services/jwt.service.js';
import UnauthorizedError from '../errors/UnauthorizedError.js';
import ForbiddenError from '../errors/ForbiddenError.js';

export const authenticate: RequestHandler = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        throw new UnauthorizedError('Token no proporcionado.');
    }
    
    if (!authHeader.startsWith('Bearer ')) {
        throw new UnauthorizedError('Token inválido.');
    }

    const token = authHeader.split(' ')[1];

    const payload = jwtService.verifyToken(token);

    req.user = payload;

    next();
};

export const authorize = (...roles: Role[]): RequestHandler => (req: Request, _res: Response, next: NextFunction) => {
    if (!roles.includes(req.user.role)) {
      throw new ForbiddenError('No tienes permisos para realizar esta acción.');
    }

    next();
};