import { useCallback, useEffect, useState } from 'react';

import UsersService from '@/features/user/services/user.service';

import type { Pagination } from '@/types/api/api-pagination';
import type { User, UserRole, UserStatus } from '@/types/domain/user';

import type { UserFilters } from '@/features/user/types/user-filters';

const useUsers = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [pagination, setPagination] = useState<Pagination | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isInitialLoading, setIsInitialLoading] = useState(true);
    const [filters, setFilters] = useState<UserFilters>({});

    const loadUsers = useCallback(async (showLoader = false) => {
        if (showLoader) {
            setIsLoading(true);
        }

        try {
            const response = await UsersService.getAll(filters);
            setUsers(response.data);
            setPagination(response.pagination);
        } finally {
            setIsLoading(false);
            setIsInitialLoading(false);
        }
    }, [filters]);

    const updateRole = async (id: string, role: UserRole) => {
        await UsersService.updateRole(id, role);
        await loadUsers();
    };

    const updateStatus = async (id: string, status: UserStatus) => {
        await UsersService.updateStatus(id, status);
        await loadUsers();
    };

    useEffect(() => {
        loadUsers(true);
    }, [loadUsers]);

    return {
        users,
        pagination,
        isLoading,
        isInitialLoading,
        filters,
        setFilters,
        loadUsers,
        updateRole,
        updateStatus,
    };
}

export default useUsers;
