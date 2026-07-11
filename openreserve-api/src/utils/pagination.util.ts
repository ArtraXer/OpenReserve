import type { PaginationMetadata } from '../types/pagination.types.js';

class PaginationUtils {
    static buildPaginationMetadata(page: number, limit: number, total: number): PaginationMetadata {
        return {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
            hasNextPage: page * limit < total,
            hasPreviousPage: page > 1,
        };
    }
}

export default PaginationUtils;