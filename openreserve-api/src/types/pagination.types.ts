export type PaginationMetadata = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
};

export type PaginationResult<T> = {
    data: T[];
    pagination: PaginationMetadata;
};