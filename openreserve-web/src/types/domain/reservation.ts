import type { Room } from '@/types/domain/room';
import type { User } from '@/types/domain/user';

export const ReservationStatus = {
    PENDING: 'PENDING',
    CONFIRMED: 'CONFIRMED',
    CANCELLED: 'CANCELLED',
} as const;

export type ReservationStatus = typeof ReservationStatus[keyof typeof ReservationStatus];

export function getReservationStatusLabel(status: ReservationStatus): string {
    switch (status) {
        case ReservationStatus.PENDING:
            return 'Pendiente';
        case ReservationStatus.CONFIRMED:
            return 'Confirmada';
        case ReservationStatus.CANCELLED:
            return 'Cancelada';
    }
}

export interface Reservation {
    id: string;
    startTime: Date;
    endTime: Date;
    status: ReservationStatus;

    room: Room;
    user: User;
}