import client from '@/api/client';

import { endpoints } from '@/api/endpoints';

import type { Room } from '@/types/domain/room';

import type { CreateRoomRequest, UpdateRoomRequest } from '@/features/rooms/types/create-room-request';
import type { RoomFilters } from '@/features/rooms/types/room-filters';

import type { ApiResponse } from '@/types/api/api-response';
import type { PaginatedApiResponse } from '@/types/api/api-paginated-response';

const RoomsService = {
    async getAll(filters?: RoomFilters): Promise<PaginatedApiResponse<Room[]>> {
        const response = await client.get<PaginatedApiResponse<Room[]>>(endpoints.rooms.getAll, { params: filters });
        return response.data;
    },

    async create(data: CreateRoomRequest): Promise<ApiResponse<Room>> {
        const response = await client.post<ApiResponse<Room>>(endpoints.rooms.create, data);
        return response.data;
    },

    async update(id: string, data: UpdateRoomRequest): Promise<ApiResponse<Room>> {
        const response = await client.patch<ApiResponse<Room>>(endpoints.rooms.update(id), data);
        return response.data;
    },

    async delete(id: string): Promise<ApiResponse<void>> {
        const response = await client.delete<ApiResponse<void>>(endpoints.rooms.delete(id));
        return response.data;
    },
};

export default RoomsService;