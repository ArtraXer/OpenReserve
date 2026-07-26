import { useEffect, useState, type ReactNode } from 'react'

import { AuthContext } from '@/contexts/AuthContext';

import type { User } from '@/types/domain/user';

import type { LoginRequest } from '@/features/auth/types/login-request';

import { AuthService } from '@/features/auth/services/auth.service';

interface Props {
    children: ReactNode;
}

function AuthProvider({ children }: Props) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function loadUser() {
            try {
                setUser(await AuthService.me());
            } catch {
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        }

        loadUser();
    }, []);

    const login = async (data: LoginRequest) => {
        setIsLoading(true);

        try {
            await AuthService.login(data);
            const user = await AuthService.me();
            setUser(user);
        } finally {
            setIsLoading(false);
        }
    }

    const logout = async () => {
        setIsLoading(true);

        try {
            await AuthService.logout();
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;