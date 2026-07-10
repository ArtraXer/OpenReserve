import { ReservationStatus, type Reservation } from "@prisma/client";

export function reservationFactory(override: Partial<Reservation> = {}): Reservation {
    return {
        id: 'reservation-id',
        userId: 'user-id',
        roomId: 'room-id',
        startTime: new Date('2026-07-10T09:00:00Z'),
        endTime: new Date('2026-07-10T11:00:00Z'),
        status: ReservationStatus.PENDING,
        createdAt: new Date(),
        updatedAt: new Date(),

        ...override,
    };
}