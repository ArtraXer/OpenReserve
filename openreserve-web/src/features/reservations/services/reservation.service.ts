import client from '@/api/client';
import { endpoints } from '@/api/endpoints';

import type { ApiResponse } from '@/types/api/api-response';
import type { Reservation } from '@/types/domain/reservation'

const ReservationService = {
    async getAll(): Promise<ApiResponse<Reservation[]>> {
        const response = await client.get<ApiResponse<Reservation[]>>(endpoints.reservations.getAll);
        return response.data;
    },

};

export default ReservationService;