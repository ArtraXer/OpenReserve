import client from '@/api/client';
import { endpoints } from '@/api/endpoints';

import type { ApiResponse } from '@/types/api/api-response';
import type { PaginatedApiResponse } from '@/types/api/api-paginated-response';
import type { Reservation } from '@/types/domain/reservation'

import { mapReservation } from '@/features/reservations/services/reservation.mapper';

import type { CreateReservationRequest, UpdateReservationRequest } from '@/features/reservations/types/create-reservation-request';
import type { ReservationFilters } from '@/features/reservations/types/reservation-filters';

const ReservationService = {
    async getAll(filters: ReservationFilters): Promise<PaginatedApiResponse<Reservation[]>> {
        const response = await client.get<PaginatedApiResponse<Reservation[]>>(endpoints.reservations.getAll, { params: filters });
        return {
            ...response.data,
            data: response.data.data.map(mapReservation),
        };
    },

    async create(data: CreateReservationRequest): Promise<ApiResponse<Reservation>> {
        const response = await client.post<ApiResponse<Reservation>>(endpoints.reservations.create, data);
        return response.data;
    },

    async update(id: string, data: UpdateReservationRequest): Promise<ApiResponse<Reservation>> {
        const response = await client.patch<ApiResponse<Reservation>>(endpoints.reservations.update(id), data);
        return response.data;
    },

    async cancel(id: string): Promise<ApiResponse<void>> {
        const response = await client.patch<ApiResponse<void>>(endpoints.reservations.cancel(id));
        return response.data;
    },

    async confirm(id: string): Promise<ApiResponse<void>> {
        const response = await client.patch<ApiResponse<void>>(endpoints.reservations.confirm(id));
        return response.data;
    },
};

export default ReservationService;