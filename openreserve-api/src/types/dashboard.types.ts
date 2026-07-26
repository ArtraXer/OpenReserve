import type { ReservationStatus } from "@prisma/client";

export interface DashboardStats {
    rooms: number;
    reservations: number;
    users: number;
}

export interface DashboardUpcomingReservation {
    id: string;
    startTime: Date;
    endTime: Date;
    status: ReservationStatus;

    room: {
        id: string;
        name: string;
    }

    user: {
        id: string;
        name: string;
    }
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
    createdAt: Date;
}

export interface DashboardResponse {
    stats: DashboardStats;
    upcomingReservations: DashboardUpcomingReservation[];
    activities: DashboardActivity[];
}