import { z } from 'zod';

export const createRoomSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'El nombre debe tener al menos 1 carácter')
    .max(100, 'El nombre no puede superar 100 caracteres'),
  capacity: z
    .number()
    .int()
    .positive(),
  location: z
    .string()
    .trim()
    .min(2, 'La ubicación debe tener al menos 2 caracteres')
    .max(100, 'La ubicación no puede superar 100 caracteres'),
});

export type CreateRoomInput = z.infer<typeof createRoomSchema>;