import type { Role, UserStatus, User } from '@prisma/client';

export type SafeUser = Omit<User, 'passwordHash'>;

export interface CreateUserData {
    name: string;
    email: string;
    passwordHash: string;
    role: Role;
}

export type UpdateUserRoleData = {
    role: Role
};

export type UpdateUserStatusData = {
    status: UserStatus
};