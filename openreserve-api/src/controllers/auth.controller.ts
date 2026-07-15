import type { Request, Response } from 'express';

import authService from '../services/auth.service.js';
import { env } from '../config/env.js';

class AuthController {
  async register(req: Request, res: Response): Promise<void> {
    const user = await authService.register(req.body);

    res.status(201).json({
      success: true,
      message: 'Usuario registrado con éxito.',
      data: user,
    });
  }

  async login(req: Request, res: Response): Promise<void> {
    const { user, token } = await authService.login(req.body);

    res.cookie("access_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    })

    res.status(200).json({
      success: true,
      message: 'Inicio de sesión exitoso.',
      data: {
        user,
      },
    });
  }

  async logout(req: Request, res: Response): Promise<void> {
    res.clearCookie("access_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    res.status(200).json({
      success: true,
      message: 'Cierre de sesión exitoso.',
    });
  }

  async me(req: Request, res: Response): Promise<void> {
    const user = await authService.getProfile(req.user.id);

    res.status(200).json({
      success: true,
      message: 'Perfil obtenido con éxito.',
      data: user,
    });
  }
}

export default new AuthController();