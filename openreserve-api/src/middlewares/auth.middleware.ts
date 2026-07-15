import type { Request, Response, NextFunction, RequestHandler } from "express";
import type { Role } from '@prisma/client';

import jwtService from '../services/jwt.service.js';
import UnauthorizedError from '../errors/UnauthorizedError.js';
import ForbiddenError from '../errors/ForbiddenError.js';

export const authenticate: RequestHandler = (req: Request, res: Response, next: NextFunction) => {
    let token = '';

    if (req.headers['authorization']?.startsWith('Bearer ')) {
        token = req.headers['authorization'].split(' ')[1];
    } else if (req.cookies && req.cookies.access_token) {
        token = req.cookies.access_token;
    }

    if (!token) {
        throw new UnauthorizedError('Token no proporcionado.');
    }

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