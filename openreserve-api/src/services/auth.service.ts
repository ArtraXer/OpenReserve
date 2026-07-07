import bcrypt from 'bcrypt';
import { Role, type User } from '@prisma/client'

import UserRepository from '../repositories/user.repository.js';
import type { LoginInput, RegisterInput } from '../validators/auth.validator.js';
import ConflictError from '../errors/ConflictError.js';
import UnauthorizedError from '../errors/UnauthorizedError.js';
import jwtService from './jwt.service.js';

type SafeUser = Omit<User, 'passwordHash'>;
type tokenSafeUser = Omit<User, 'passwordHash' | 'email' | 'name'>;
type LoginResponse = { user: SafeUser; token: string; };

class AuthService {
    async registerUser(data: RegisterInput): Promise<SafeUser> {
        const existingUser = await UserRepository.findByEmail(data.email);

        if (existingUser) {
            throw new ConflictError('El correo ya está registrado.');
        }

        const hashedPassword = await bcrypt.hash(data.password, Number(process.env.BCRYPT_SALT_ROUNDS ?? 12));

        const user = await UserRepository.create({
            name: data.name,
            email: data.email,
            passwordHash: hashedPassword,
            role: Role.USER,
        });

        const { passwordHash, ...safeUser } = user;
        return safeUser;
    };

    async loginUser(data: LoginInput): Promise<LoginResponse>  {
        const existingUser = await UserRepository.findByEmail(data.email);
        
        if (!existingUser) {
            throw new UnauthorizedError('Credenciales inválidas.');
        }

        const isPasswordValid = await bcrypt.compare(data.password, existingUser.passwordHash);

        if(!isPasswordValid) {
            throw new UnauthorizedError('Credenciales inválidas.');
        }

        const token = jwtService.generateToken(existingUser);

        const { passwordHash, ...safeUser } = existingUser;
        return {
            user: safeUser,
            token,
        };
    };
}

export default new AuthService();