import client from '@/api/client';

import { endpoints } from '@/api/endpoints';
import type { User, UserRole, UserStatus } from '@/types/domain/user';
import type { ApiResponse } from '@/types/api/api-response';
import type { PaginatedApiResponse } from '@/types/api/api-paginated-response';


import type { UserFilters } from '@/features/user/types/user-filters';

const UsersService = {
    async getAll(filters?: UserFilters): Promise<PaginatedApiResponse<User[]>> {
        const response = await client.get<PaginatedApiResponse<User[]>>(endpoints.users.getAll, { params: filters });
        return response.data;
    },

    async updateRole(id: string, role: UserRole): Promise<ApiResponse<User>> {
        const response = await client.patch<ApiResponse<User>>(endpoints.users.updateRole(id), { role });
        return response.data;
    },

    async updateStatus(id: string, status: UserStatus): Promise<ApiResponse<User>> {
        const response = await client.patch<ApiResponse<User>>(endpoints.users.updateStatus(id), { status });
        return response.data;
    },
};

export default UsersService;