import type { User } from "@prisma/client";
import jwt from 'jsonwebtoken';

import { env } from '../config/env.js';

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
}

export default new JwtService();