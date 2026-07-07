import prisma from '../config/prisma.js';

type CreateUserData = {
  name: string;
  email: string;
  passwordHash: string;
  role: 'USER' | 'ADMIN';
};

export class UserRepository {
  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async create(data: CreateUserData) {
    return prisma.user.create({
      data,
    });
  }
}
