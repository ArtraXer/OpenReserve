import { z } from 'zod';

import { stripSeconds } from '@/lib/date';

export const resevationValidator = z.object({
    roomId: z.string().uuid("Debe seleccionar una sala."),

    startTime: z
        .date("Debe seleccionar una fecha de inicio.")
        .refine(
            (data) => stripSeconds(data) >= stripSeconds(new Date()),
            {
                message: 'La fecha de inicio no puede estar en el pasado.',
                path: ['startTime'],
            }
        ),

    endTime: z.date("Debe seleccionar una fecha de fin."),
}).refine(
    (data) => data.endTime > data.startTime,
    {
        message: 'La fecha de fin debe ser posterior a la fecha de inicio.',
        path: ['endTime'],
    }
);

export type ReservationFormData = z.infer<typeof resevationValidator>;