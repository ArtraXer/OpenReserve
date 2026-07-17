import { z } from 'zod';

export const resevationValidator = z.object({
    roomId: z.string().uuid("Debe seleccionar una sala."),
    startTime: z.date("Debe seleccionar una fecha de inicio."),
    endTime: z.date("Debe seleccionar una fecha de fin."),
}).refine(
    (data) => data.endTime > data.startTime,
    {
        message: 'La fecha de fin debe ser posterior a la fecha de inicio.',
        path: ['endTime'],
    }
);

export type ReservationFormData = z.infer<typeof resevationValidator>;