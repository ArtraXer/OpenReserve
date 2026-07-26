import prisma from '../config/prisma.js';
import type { Prisma, Role, User, UserStatus } from '@prisma/client';

import type { CreateUserData } from '../types/user.types.js';

class UserRepository {
  async count(where: Prisma.UserWhereInput): Promise<number> {
    return prisma.user.count({ where });
  }

  async findAll(where: Prisma.UserWhereInput, orderBy: Prisma.UserOrderByWithRelationInput, skip: number, take: number): Promise<User[]> {
    return prisma.user.findMany({
      where,
      orderBy,
      skip,
      take,
    });
  }

  async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { id },
    });
  }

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

  async updateRole(id: string, role: Role): Promise<User> {
    return prisma.user.update({
      where: { id },
      data: { role },
    });
  }

  async updateStatus(id: string, status: UserStatus): Promise<User> {
    return prisma.user.update({
      where: { id },
      data: { status },
    });
  }
}

export default new UserRepository();