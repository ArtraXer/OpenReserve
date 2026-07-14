import client from '@/api/client';

import type { User } from '@/types/auth/auth';
import type { LoginRequest } from '@/types/auth/login-request';
import type { LoginResponse } from '@/types/auth/login-response';

export const AuthService = {
    async login(data: LoginRequest): Promise<LoginResponse> {
        const response = await client.post<LoginResponse>("/auth/login", data);
        return response.data;
    },

    async me(): Promise<User> {
        const response = await client.get("/auth/me");
        return response.data.data;
    },

    async logout(): Promise<void> {
        await client.post("/auth/logout");
    }
}
