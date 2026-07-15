import client from '@/api/client';

import { endpoints } from '@/api/endpoints';
import type { Room } from '@/types/domain/room';
import type { PaginatedApiResponse } from '@/types/api/api-paginated-response';

const RoomsService = {
    async getAll(): Promise<PaginatedApiResponse<Room[]>> {
        const response = await client.get<PaginatedApiResponse<Room[]>>(endpoints.rooms.getAll);
        return response.data;
    },
};

export default RoomsService;