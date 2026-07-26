import type { Role, UserStatus, User } from '@prisma/client';

export type SafeUser = Omit<User, 'passwordHash'>;

export interface CreateUserData {
    name: string;
    email: string;
    passwordHash: string;
    role: Role;
}

export type UpdateUserRoleData = {
    authenticatedUserId: string;
    userId: string;
    role: Role
};

export type UpdateUserStatusData = {
    authenticatedUserId: string;
    userId: string;
    status: UserStatus
};