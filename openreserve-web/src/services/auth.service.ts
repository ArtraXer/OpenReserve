import client from "@/api/client";

import type { LoginRequest } from "@/types/auth/login-request";
import type { LoginResponse } from "@/types/auth/login-response";

export const AuthService = {
    async login(data: LoginRequest): Promise<LoginResponse> {
        const response = await client.post<LoginResponse>("/auth/login", data);
        return response.data;
    },
}
