import { Role, UserStatus } from '@prisma/client';
import { z } from 'zod';

export const updateRoleSchema = z.object({
    role: z
        .nativeEnum(Role),
});

export type UpdateRoleInput = z.infer<typeof updateRoleSchema>;
export type UpdateRoleBody = z.infer<typeof updateRoleSchema>;

export const updateStatusSchema = z.object({
    status: z
        .nativeEnum(UserStatus),
});

export type UpdateStatusInput = z.infer<typeof updateStatusSchema>;
export type UpdateStatusBody = z.infer<typeof updateStatusSchema>;
