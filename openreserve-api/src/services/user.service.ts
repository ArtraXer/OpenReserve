import { Role, UserStatus, type Prisma } from '@prisma/client';

import userRepository from '../repositories/user.repository.js';
import type { PaginationResult } from '../types/pagination.types.js';
import type { SafeUser, UpdateUserRoleData, UpdateUserStatusData } from '../types/user.types.js';
import type { UserFilters } from '../validators/filter.validator.js';
import FilterUtils from '../utils/filter.util.js';
import PaginationUtils from '../utils/pagination.util.js';
import NotFoundError from '../errors/NotFoundError.js';
import ConflictError from '../errors/ConflictError.js';


class UserService {
    async getAll(filters: UserFilters): Promise<PaginationResult<SafeUser>> {
        const { page, limit } = filters;

        const skip = (page - 1) * limit;
        const take = limit;

        const where = FilterUtils.buildUserFilters(filters);
        const orderBy = FilterUtils.buildSort(filters) as Prisma.UserOrderByWithRelationInput;

        const [users, total] = await Promise.all([
            userRepository.findAll(where, orderBy, skip, take),
            userRepository.count(where),
        ]);

        return {
            data: users,
            pagination: PaginationUtils.buildPaginationMetadata(page, limit, total)
        }
    }

    async updateRole(data: UpdateUserRoleData): Promise<SafeUser> {
        const user = await userRepository.findById(data.userId);
        if (!user) {
            throw new NotFoundError('Usuario no encontrado.');
        }

        if (data.userId === data.authenticatedUserId) {
            throw new ConflictError('No puedes cambiar tu propio rol.');
        }

        if (user.role === data.role) {
            throw new ConflictError('El usuario ya tiene ese rol.');
        }

        return userRepository.updateRole(data.userId, data.role);
    }

    async updateStatus(data: UpdateUserStatusData): Promise<SafeUser> {
        const user = await userRepository.findById(data.userId);
        if (!user) {
            throw new NotFoundError('Usuario no encontrado.');
        }

        if (data.userId === data.authenticatedUserId) {
            throw new ConflictError('No puedes cambiar tu propio estado.');
        }

        if (user.status === data.status) {
            throw new ConflictError('El usuario ya tiene ese estado.');
        }

        return userRepository.updateStatus(data.userId, data.status);
    }
}

export default new UserService();