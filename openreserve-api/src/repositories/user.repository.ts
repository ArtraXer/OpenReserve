import prisma from '../config/prisma.js';
import { Role, User } from '@prisma/client';

type CreateUserData = Omit<User, 'id' | 'createdAt' | 'updatedAt' | 'reservations'>;

export class UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async create(data: CreateUserData): Promise<User> {
    return prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        passwordHash: data.passwordHash,
        role: data.role,
      },
    });
  }
}
