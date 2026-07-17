import type { Reservation } from '@/types/domain/reservation';

export const mapReservation = (reservation: Reservation): Reservation => {
    return {
        ...reservation,
        startTime: new Date(reservation.startTime),
        endTime: new Date(reservation.endTime),
    };
}