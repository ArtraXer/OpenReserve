import bcrypt from 'bcrypt';
import { Role, type User } from '@prisma/client'

import UserRepository from '../repositories/user.repository.js';
import type { RegisterInput } from '../validators/auth.validator.js';

class AuthService {
    async registerUser(data: RegisterInput) {
        const existingUser = await UserRepository.findByEmail(data.email);

        if (existingUser) {
            throw new Error('El correo ya está registrado.');
        }

        const hashedPassword = await bcrypt.hash(data.password, Number(process.env.BCRYPT_SALT_ROUNDS));

        const user = await UserRepository.create({
            name: data.name,
            email: data.email,
            passwordHash: hashedPassword,
            role: Role.USER,
        });

        const { passwordHash, ...safeUser } = user;
        return safeUser;
    };
}

export default new AuthService();