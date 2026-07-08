import { Role, type User } from "@prisma/client";
import jwt from 'jsonwebtoken';

import { env } from '../config/env.js';
import UnauthorizedError from "../errors/UnauthorizedError.js";

export type JwtPayload = {
  id: string;
  role: Role;
};


class JwtService {
  generateToken(user: Pick<User, 'id' | 'role'>): string {
    return jwt.sign(
      {
        sub: user.id,
        role: user.role,
      },
      env.jwtSecret,
      {
        expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn'],
      },
    );
  }

  verifyToken(token: string): JwtPayload {
    if (!token) {
      throw new UnauthorizedError('Token inválido.');
    }

    try {
      const payload = jwt.verify(token, env.jwtSecret);

      if (typeof payload === 'string') {
        throw new UnauthorizedError('Token inválido.');
      }

      return {
        id: payload.sub as string,
        role: payload.role as Role,
      };
    }
    catch {
      throw new UnauthorizedError('Token inválido.');
    }
  }
}

export default new JwtService();