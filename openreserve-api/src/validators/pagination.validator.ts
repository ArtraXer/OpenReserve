import { z } from 'zod';

const DEFAULT_PAGE = 1;
const DEFAULT_MIN = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

export const paginationSchema = z.object({
    page: z.coerce
        .number()
        .int('La página debe ser un número entero.')
        .min(DEFAULT_MIN, 'La página debe ser mayor que 0.')
        .optional()
        .default(DEFAULT_PAGE),
    limit: z.coerce
        .number()
        .int('El límite debe ser un número entero.')
        .min(DEFAULT_MIN, 'El límite debe ser mayor que 0.')
        .max(MAX_LIMIT, 'El límite no puede ser mayor que 100.')
        .default(DEFAULT_LIMIT),
});

export type PaginationQuery = z.infer<typeof paginationSchema>;
