import { useEffect, useState } from 'react';

import type { Room } from '@/types/domain/room';

import RoomsService from '@/features/rooms/services/room.service';

import type { CreateRoomRequest, UpdateRoomRequest } from '@/features/rooms/types/create-room-request';
import type { RoomFilters } from '@/features/rooms/types/room-filters';

function useRooms() {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isInitialLoading, setIsInitialLoading] = useState<boolean>(true);
    const [filters, setFilters] = useState<RoomFilters>({
        page: 1,
        limit: 10,
    });

    useEffect(() => {
        loadRooms(true);
    }, [filters]);

    const loadRooms = async (showLoader = true) => {
        if (showLoader) {
            setIsLoading(true);
        }

        try {
            const response = await RoomsService.getAll(filters);
            setRooms(response.data);
        } finally {
            setIsLoading(false);
            setIsInitialLoading(false);
        }
    };

    const createRoom = async (data: CreateRoomRequest) => {
        await RoomsService.create(data);
        await loadRooms();
    };

    const updateRoom = async (id: string, data: UpdateRoomRequest) => {
        await RoomsService.update(id, data);
        await loadRooms();
    };

    const deleteRoom = async (id: string) => {
        await RoomsService.delete(id);
        await loadRooms();
    };

    return {
        rooms,
        isLoading,
        filters,
        isInitialLoading,
        setIsInitialLoading,
        setFilters,
        loadRooms,
        createRoom,
        updateRoom,
        deleteRoom,
    };
}

export default useRooms;