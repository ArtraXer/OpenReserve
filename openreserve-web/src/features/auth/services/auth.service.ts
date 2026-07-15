import client from '@/api/client';

import type { User } from '@/types/domain/user';
import type { LoginRequest } from '@/features/auth/types/login-request';
import type { LoginResponse } from '@/features/auth/types/login-response';
import { endpoints } from '@/api/endpoints';

export const AuthService = {
    async login(data: LoginRequest): Promise<LoginResponse> {
        const response = await client.post<LoginResponse>(endpoints.auth.login, data);
        return response.data;
    },

    async me(): Promise<User> {
        const response = await client.get(endpoints.auth.current);
        return response.data.data;
    },

    async logout(): Promise<void> {
        await client.post(endpoints.auth.logout);
    }
}
