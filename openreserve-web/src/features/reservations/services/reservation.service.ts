import client from '@/api/client';
import { endpoints } from '@/api/endpoints';

import type { ApiResponse } from '@/types/api/api-response';
import type { Reservation } from '@/types/domain/reservation'
import type { CreateReservationRequest } from '@/features/reservations/types/create-reservation-request';

const ReservationService = {
    async getAll(): Promise<ApiResponse<Reservation[]>> {
        const response = await client.get<ApiResponse<Reservation[]>>(endpoints.reservations.getAll);
        return response.data;
    },

    async create(data: CreateReservationRequest): Promise<ApiResponse<Reservation>> {
        const response = await client.post<ApiResponse<Reservation>>(endpoints.reservations.create, data);
        return response.data;
    },
};

export default ReservationService;