import type { ReservationStatus } from '@/types/domain/reservation';

import {
    UserPlus,
    UserPen,
    Building2,
    CalendarPlus,
    CalendarX,
    CalendarCheck,
    CalendarDays,
    Activity,
    type LucideIcon,
} from 'lucide-react';

export interface DashboardStats {
    users: number;
    rooms: number;
    reservations: number;
}

export interface DashboardUpcomingReservation {
    id: string;
    startTime: string;
    endTime: string;
    status: ReservationStatus;
    room: {
        id: string;
        name: string;
    };
    user: {
        id: string;
        name: string;
    };
}

export type ActivityType =
    | "USER_CREATED"
    | "USER_MODIFIED"
    | "ROOM_CREATED"
    | "ROOM_MODIFIED"
    | "RESERVATION_CREATED"
    | "RESERVATION_CANCELLED"
    | "RESERVATION_MODIFIED"
    | "RESERVATION_CONFIRMED";

export interface DashboardActivity {
    id: string;
    type: ActivityType;
    title: string;
    description: string;
    createdAt: string;
}

export interface DashboardResponse {
    stats: DashboardStats;
    upcomingReservations: DashboardUpcomingReservation[];
    activities: DashboardActivity[];
}

export function getActivityIcon(type: ActivityType): LucideIcon {
    switch (type) {
        case 'USER_CREATED':
            return UserPlus;
        case 'USER_MODIFIED':
            return UserPen;
        case 'ROOM_CREATED':
        case 'ROOM_MODIFIED':
            return Building2;
        case 'RESERVATION_CREATED':
            return CalendarPlus;
        case 'RESERVATION_CANCELLED':
            return CalendarX;
        case 'RESERVATION_CONFIRMED':
            return CalendarCheck;
        case 'RESERVATION_MODIFIED':
            return CalendarDays;
        default:
            return Activity;
    }
}