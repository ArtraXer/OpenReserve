import bcrypt from 'bcrypt';
import { Role, UserStatus } from '@prisma/client'

import UserRepository from '../repositories/user.repository.js';
import type { LoginInput, RegisterInput } from '../validators/auth.validator.js';
import ConflictError from '../errors/ConflictError.js';
import UnauthorizedError from '../errors/UnauthorizedError.js';
import jwtService from './jwt.service.js';
import NotFoundError from '../errors/NotFoundError.js';
import type { SafeUser } from '../types/user.types.js';

type LoginResponse = { user: SafeUser; token: string; };

class AuthService {
    async register(data: RegisterInput): Promise<SafeUser> {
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

    async login(data: LoginInput): Promise<LoginResponse> {
        const existingUser = await UserRepository.findByEmail(data.email);

        if (!existingUser) {
            throw new UnauthorizedError('Credenciales inválidas.');
        }

        const isPasswordValid = await bcrypt.compare(data.password, existingUser.passwordHash);

        if (!isPasswordValid) {
            throw new UnauthorizedError('Credenciales inválidas.');
        }

        if (existingUser.status === UserStatus.DISABLED) {
            throw new ConflictError('Tu cuenta está deshabilitada. Contacta con un administrador.');
        }

        if (existingUser.status === UserStatus.BANNED) {
            throw new ConflictError('Tu cuenta ha sido bloqueada.');
        }

        const token = jwtService.generateToken(existingUser);

        const { passwordHash, ...safeUser } = existingUser;
        return {
            user: safeUser,
            token,
        };
    };

    async getProfile(id: string): Promise<SafeUser> {
        const user = await UserRepository.findById(id);

        if (!user) {
            throw new NotFoundError('Usuario no encontrado.');
        }

        const { passwordHash, ...safeUser } = user;

        return safeUser;
    }
}

export default new AuthService();