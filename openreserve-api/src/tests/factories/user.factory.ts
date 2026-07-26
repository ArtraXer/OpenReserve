import { Role, UserStatus, type User } from "@prisma/client";

export function userFactory(override: Partial<User> = {}): User {
    return {
        id: 'user-id',
        email: 'jhon@example.com',
        name: 'John Doe',
        passwordHash: 'hashed-password',
        role: Role.USER,
        status: UserStatus.ACTIVE,
        createdAt: new Date(),
        updatedAt: new Date(),

        ...override,
    };
}