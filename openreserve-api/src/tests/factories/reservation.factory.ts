import { ReservationStatus } from "@prisma/client";

import type { SafeReservation } from "../../types/reservation.types.js";

export function reservationFactory(override: Partial<SafeReservation> = {}): SafeReservation {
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
        user: {
            id: 'user-id',
            name: 'Test User',
            email: 'test@test.com',
        },
        room: {
            id: 'room-id',
            name: 'Sala 1',
            capacity: 10,
            location: 'Primera planta',
            createdAt: new Date(),
            updatedAt: new Date(),
        },

        ...override,
    };
}