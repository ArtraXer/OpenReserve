export interface DashboardStats {
    rooms: number;
    reservations: number;
    users: number;
}

export interface DashboardUpcomingReservation {
    id: string;
    startTime: Date;
    endTime: Date;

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
    | "RESERVATION_CREATED";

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
}