import type { UserRole, UserStatus } from '@/types/domain/user';

export interface UserFilters {
    name?: string;
    email?: string;
    role?: UserRole;
    status?: UserStatus;
    page?: number;
    limit?: number;
    sortBy?: 'name' | 'email' | 'role' | 'status' | 'createdAt' | 'updatedAt';
    sortOrder?: 'asc' | 'desc';
}
