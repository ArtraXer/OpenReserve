import type { Role, User } from '@prisma/client';

export type SafeUser = Omit<User, 'passwordHash'>;

export interface CreateUserData {
    name: string;
    email: string;
    passwordHash: string;
    role: Role;
}