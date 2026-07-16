import type { Room } from '@/types/domain/room';
import type { User } from '@/types/domain/user';

export type ReservationStatus =
    'PENDING' | 'CONFIRMED' | 'CANCELLED';

export interface Reservation {
    id: string;
    startTime: Date;
    endTime: Date;
    status: ReservationStatus;

    room: Room;
    user: User;
}