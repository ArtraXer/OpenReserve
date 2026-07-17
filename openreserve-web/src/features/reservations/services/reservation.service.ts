import client from '@/api/client';
import { endpoints } from '@/api/endpoints';

import type { ApiResponse } from '@/types/api/api-response';
import type { Reservation } from '@/types/domain/reservation'

import { mapReservation } from '@/features/reservations/services/reservation.mapper';
import type { CreateReservationRequest, UpdateReservationRequest } from '@/features/reservations/types/create-reservation-request';

const ReservationService = {
    async getAll(): Promise<ApiResponse<Reservation[]>> {
        const response = await client.get<ApiResponse<Reservation[]>>(endpoints.reservations.getAll);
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