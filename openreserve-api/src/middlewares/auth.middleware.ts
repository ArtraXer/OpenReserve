import type { Request, Response, NextFunction, RequestHandler } from "express";

import jwtService from "../services/jwt.service.js";
import UnauthorizedError from "../errors/UnauthorizedError.js";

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