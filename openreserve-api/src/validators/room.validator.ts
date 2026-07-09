import { z } from 'zod';

const roomFields = {
  name: z
    .string()
    .trim()
    .min(2, 'El nombre debe tener al menos 2 caracteres.')
    .max(100, 'El nombre no puede superar 100 caracteres.'),
  capacity: z
    .number()
    .int('La capacidad debe ser un número entero.')
    .positive('La capacidad debe ser mayor que 0.'),
  location: z
    .string()
    .trim()
    .min(2, 'La ubicación debe tener al menos 2 caracteres.')
    .max(100, 'La ubicación no puede superar 100 caracteres.'),
};

export const createRoomSchema = z.object(roomFields);

export type CreateRoomInput = z.infer<typeof createRoomSchema>;

export const updateRoomSchema = z.object({
  name: roomFields.name.optional(),
  capacity: roomFields.capacity.optional(),
  location: roomFields.location.optional(),
});

export type UpdateRoomInput = z.infer<typeof updateRoomSchema>;

export const roomIdSchema = z.object({
  id: z
    .string()
    .uuid('El id de la sala no es válido.'),
});

export type RoomIdInput = z.infer<typeof roomIdSchema>;