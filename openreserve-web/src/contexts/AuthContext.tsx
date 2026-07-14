import { createContext } from 'react';

import type { User } from '@/types/auth/auth';
import type { LoginRequest } from '@/types/auth/login-request';

export interface AuthContextType {
    user: User | null;
    isLoading: boolean;

    login: (data: LoginRequest) => Promise<void>;
    logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);