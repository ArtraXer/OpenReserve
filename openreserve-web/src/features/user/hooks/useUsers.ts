import { useEffect, useState } from 'react';

import UsersService from '@/features/user/services/user.service';

import type { User, UserRole, UserStatus } from '@/types/domain/user';

const useUsers = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        loadUsers(true);
    }, []);

    const loadUsers = async (showLoader = false) => {
        if (showLoader) {
            setIsLoading(true);
        }

        try {
            const response = await UsersService.getAll();
            setUsers(response.data);
        } finally {
            setIsLoading(false);
        }
    };

    const updateRole = async (id: string, role: UserRole) => {
        await UsersService.updateRole(id, role);
        await loadUsers();
    };

    const updateStatus = async (id: string, status: UserStatus) => {
        await UsersService.updateStatus(id, status);
        await loadUsers();
    };

    return {
        users,
        isLoading,
        loadUsers,
        updateRole,
        updateStatus,
    };
}

export default useUsers;
