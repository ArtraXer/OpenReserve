export const UserRole = {
    ADMIN: 'ADMIN',
    USER: 'USER',
} as const;

export type UserRole = typeof UserRole[keyof typeof UserRole];

export const UserStatus = {
    ACTIVE: 'ACTIVE',
    DISABLED: 'DISABLED',
    BANNED: 'BANNED',
} as const;

export type UserStatus = typeof UserStatus[keyof typeof UserStatus];

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    status: UserStatus;
    createdAt: string;
    updatedAt: string;
}

export const getUserRoleLabel = (role: UserRole) => {
    switch (role) {
        case UserRole.ADMIN:
            return 'Administrador';
        case UserRole.USER:
            return 'Usuario';
    }
};

export const getUserStatusLabel = (status: UserStatus) => {
    switch (status) {
        case UserStatus.ACTIVE:
            return 'Activo';
        case UserStatus.DISABLED:
            return 'Deshabilitado';
        case UserStatus.BANNED:
            return 'Bloqueado';
    }
};