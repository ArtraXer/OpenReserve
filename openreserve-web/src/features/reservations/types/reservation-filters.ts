import type { ReservationStatus } from "@/types/domain/reservation";

export interface ReservationFilters {
    status?: ReservationStatus;

    roomId?: string;
    userId?: string;

    page?: number;
    limit?: number;

    startTime?: string;
    endTime?: string;

    sortBy?: 'status' | 'startTime' | 'endTime' | 'createdAt' | 'updatedAt';
    sortOrder?: 'asc' | 'desc';
}