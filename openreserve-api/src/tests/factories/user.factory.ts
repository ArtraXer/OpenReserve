import { Role, type User } from "@prisma/client";

export function userFactory(override: Partial<User> = {}): User {
    return {
        id: 'user-id',
        email: 'jhon@example.com',
        name: 'John Doe',
        passwordHash: 'hashed-password',
        role: Role.USER,
        createdAt: new Date(),
        updatedAt: new Date(),

        ...override,
    };
}