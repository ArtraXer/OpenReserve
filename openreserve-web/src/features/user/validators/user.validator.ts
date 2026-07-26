import { z } from 'zod';

import { UserRole, UserStatus } from '@/types/domain/user';

export const userValidator = z.object({
    role: z
        .enum(UserRole)
        .refine((value) => Object.values(UserRole).includes(value), 'El rol debe ser ADMIN o USER.'),
    status: z
        .enum(UserStatus)
        .refine((value) => Object.values(UserStatus).includes(value), 'El estado debe ser ACTIVO, DESHABILITADO o BLOQUEADO.'),
});

export type UserFormData = z.input<typeof userValidator>;

