import type { Request, Response } from 'express';

import authService from '../services/auth.service.js';


class AuthController {
    async register(_req: Request, res: Response) {
        try {
            const user = authService.registerUser(_req.body);

            res.status(201).json({
                success: true,
                message: 'Usuario registrado con éxito.',
                user: user,
            });
        }
        catch (err) {
            res.status(400).json({
                success: false,
                message: 'Request validation failed',
                errors: err instanceof Error ? err.message : 'Error desconocido.',
            });
        }
        
    };
}

export default new AuthController();