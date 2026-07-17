import { useContext } from 'react'

import { UserRole } from '@/types/domain/user';
import { AuthContext } from '@/contexts/AuthContext'

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth debe estar dentro de AuthProvider');
    }

    return {
        ...context,
        isAuthenticated: context.user !== null,
        isAdmin: context.user?.role === UserRole.ADMIN,
    };
}