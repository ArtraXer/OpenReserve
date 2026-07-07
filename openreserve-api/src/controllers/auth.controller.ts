import type { Request, Response } from 'express';

import authService from '../services/auth.service.js';


class AuthController {
    async register(req: Request, res: Response) {
        try {
            const user = await authService.registerUser(req.body);

            return res.status(201).json({
                success: true,
                message: 'Usuario registrado con éxito.',
                data: user,
            });
        }
        catch (err) {
            return res.status(400).json({
                success: false,
                message: 'Request validation failed',
                errors: err instanceof Error ? err.message : 'Error desconocido.',
            });
        }
        
    };
}

export default new AuthController();