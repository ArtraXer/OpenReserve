import type { Prisma } from '@prisma/client';

export interface CreateReservationData {
    userId: string;
    roomId: string;
    startTime: Date;
    endTime: Date;
}

export type UpdateReservationData = Partial<Omit<CreateReservationData, 'userId'>>;

export type SafeReservation = Prisma.ReservationGetPayload<{
    include: {
        room: true,
        user: {
            select: {
                id: true,
                name: true,
                email: true,
            }
        }
    }
}>;
