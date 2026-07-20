import type { Prisma } from '@prisma/client';

import userRepository from '../repositories/user.repository.js';
import type { PaginationResult } from '../types/pagination.types.js';
import type { SafeUser } from '../types/user.types.js';
import type { UserFilters } from '../validators/filter.validator.js';
import FilterUtils from '../utils/filter.util.js';
import PaginationUtils from '../utils/pagination.util.js';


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
}

export default new UserService();