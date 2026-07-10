import { ReservationStatus, type Reservation } from "@prisma/client";

export function reservationFactory(override: Partial<Reservation> = {}): Reservation {
    const startTime = new Date();
    startTime.setDate(startTime.getDate() + 1);

    const endTime = new Date(startTime);
    endTime.setHours(endTime.getHours() + 2);

    return {
        id: 'reservation-id',
        userId: 'user-id',
        roomId: 'room-id',
        startTime,
        endTime,
        status: ReservationStatus.PENDING,
        createdAt: new Date(),
        updatedAt: new Date(),

        ...override,
    };
}