import { z } from 'zod';

export const sortingSchema = z.object({
    sortBy: z
        .enum(['createdAt', 'updatedAt']),
    order: z
        .enum(['asc', 'desc'])
        .default('desc'),
});