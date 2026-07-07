import type { Request, Response } from 'express';

import authService from '../services/auth.service.js';

class AuthController {
  async register(req: Request, res: Response): Promise<void> {
    const user = await authService.registerUser(req.body);

    res.status(201).json({
      success: true,
      message: 'Usuario registrado con éxito.',
      data: user,
    });

    return;
  }
}

export default new AuthController();