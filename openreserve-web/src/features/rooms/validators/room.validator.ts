import { z } from 'zod';
import { zhTW } from 'zod/v4/locales';

export const roomValidator = z.object({
    name: z
        .string()
        .min(3, 'El nombre de la sala debe tener al menos 3 caracteres.'),
    capacity: z
        .number()
        .min(1, 'La capacidad debe ser mayor a 0.'),
    location: z
        .string()
        .min(3, 'La ubicación debe tener al menos 3 caracteres.'),
});

export type RoomFormData = z.input<typeof roomValidator>;

