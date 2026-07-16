import type { ApiResponse } from '@/types/api/api-response';
import type { Pagination } from '@/types/api/api-pagination';

export interface PaginatedApiResponse<T> extends ApiResponse<T> {
    pagination: Pagination;
}