import { z } from 'zod';
import { ReservationStatus } from '@prisma/client';

import { paginationSchema } from './pagination.validator.js';
import { sortingSchema } from './sorting.validator.js';

export const roomFiltersSchema = paginationSchema.extend({
    name: z
        .string()
        .optional(),
    location: z
        .string()
        .optional(),
    capacity: z.coerce
        .number()
        .int('La capacidad debe ser un número entero.')
        .positive('La capacidad debe ser un número positivo.')
        .optional(),
}).extend({
    sortBy: z
        .enum(['name', 'capacity', 'createdAt', 'updatedAt'])
        .default('createdAt'),
    order: sortingSchema.shape.order,
});

export type RoomFilters = z.infer<typeof roomFiltersSchema>;

export const reservationFiltersSchema = paginationSchema.extend({
    status: z
        .nativeEnum(ReservationStatus)
        .optional(),
    roomId: z
        .uuid()
        .optional(),
    userId: z
        .uuid()
        .optional(),
    startTime: z.coerce
        .date()
        .optional(),
    endTime: z.coerce
        .date()
        .optional(),
}).extend({
    sortBy: z
        .enum(['status', 'startTime', 'endTime', 'createdAt', 'updatedAt'])
        .default('createdAt'),
    order: sortingSchema.shape.order,
});

export type ReservationFilters = z.infer<typeof reservationFiltersSchema>;
