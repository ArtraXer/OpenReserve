import type { Reservation } from '@prisma/client';

export interface CreateReservationData {
    userId: string;
    roomId: string;
    startTime: Date;
    endTime: Date;
}

export type UpdateReservationData = Partial<Omit<CreateReservationData, 'userId'>>;

export type SafeReservation = Reservation;
