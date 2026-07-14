import { useEffect, useState } from 'react'
import type { ReactNode } from 'react';

import { AuthContext } from '@/contexts/AuthContext';
import { AuthService } from '@/services/auth.service';
import type { User } from '@/types/auth/auth';
import type { LoginRequest } from '@/types/auth/login-request';

interface Props {
    children: ReactNode;
}

function AuthProvider({ children }: Props) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadUser() {
            try {
                setUser(await AuthService.me());
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        loadUser();
    }, []);

    const login = async (data: LoginRequest) => {
        setLoading(true);

        try {
            await AuthService.login(data);
            const user = await AuthService.me();
            setUser(user);
        } finally {
            setLoading(false);
        }
    }

    const logout = async () => {
        setLoading(true);

        try {
            await AuthService.logout();
            setUser(null);
        } finally {
            setLoading(false);
        }
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;