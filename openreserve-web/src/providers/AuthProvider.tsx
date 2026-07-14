import { useEffect, useState } from 'react'
import type { ReactNode } from 'react';

import { AuthContext } from '@/contexts/AuthContext';
import { AuthService } from '@/services/auth.service';
import type { User } from '@/types/user/user';
import type { LoginRequest } from '@/types/auth/login-request';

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