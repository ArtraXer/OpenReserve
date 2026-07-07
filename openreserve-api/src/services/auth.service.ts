import bcrypt from 'bcrypt';
import UserRepository from '../repositories/user.repository.js';

interface RegisterInput {
    name: string;
    email: string;
    password: string;
}

export const registerUser = async (data: RegisterInput) => {
    const existingUser = await UserRepository.findByEmail(data.email);

    if (existingUser) {
        throw new Error('El correo ya esta registrado.');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser = await UserRepository.create({
        name: data.name,
        email: data.email,
        passwordHash: hashedPassword,
        role: 'USER',
    });

    const { passwordHash, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
};