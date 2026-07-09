import { z } from 'zod';

const MAX_RESERVATION_DURATION = 24 * 60 * 60 * 1000;

const reservationFields = {
    roomId: z
        .string()
        .uuid('La sala no es válida.'),
    startTime: z
        .coerce.date({
            error: 'La fecha y hora de inicio no es válida.',
        }),
    endTime: z
        .coerce.date({
            error: 'La fecha y hora de fin no es válida.',
        }),
};

export const createReservationSchema = z
    .object(reservationFields)
    .refine((data) => data.startTime < data.endTime, {
        message: 'La fecha y hora de inicio debe ser anterior a la fecha y hora de fin.',
        path: ['endTime'],
    })
    .refine(
        (data) => {
            const duration = data.endTime.getTime() - data.startTime.getTime();
            return duration <= MAX_RESERVATION_DURATION;
        },
        {
            message: 'La reserva no puede superar las 24 horas.',
            path: ['endTime'],
        });

export type CreateReservationInput = z.infer<typeof createReservationSchema>;

export const updateReservationSchema = z
    .object({
        roomId: reservationFields.roomId.optional(),
        startTime: reservationFields.startTime.optional(),
        endTime: reservationFields.endTime.optional(),
    })
    .refine(
        (data) => {
            if (data.startTime && data.endTime) {
                return data.startTime < data.endTime;
            }
            return true;
        },
        {
            message: 'La fecha y hora de inicio debe ser anterior a la fecha y hora de fin.',
            path: ['endTime'],
        }
    )
    .refine(
        (data) => {
            if (data.startTime && data.endTime) {
                const duration = data.endTime.getTime() - data.startTime.getTime();
                return duration <= MAX_RESERVATION_DURATION;
            }
            return true;
        },
        {
            message: 'La reserva no puede superar las 24 horas.',
            path: ['endTime'],
        }
    );

export type UpdateReservationInput = z.infer<typeof updateReservationSchema>;

export const reservationIdSchema = z.object({
    id: z
        .string()
        .uuid('El id de la reserva no es válido.'),
});

export type ReservationIdInput = z.infer<typeof reservationIdSchema>;