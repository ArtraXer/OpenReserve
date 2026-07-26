import { useEffect, useState } from 'react';

import type { Room } from '@/types/domain/room';

import RoomsService from '@/features/rooms/services/room.service';

import type { CreateRoomRequest, UpdateRoomRequest } from '@/features/rooms/types/create-room-request';

function useRooms() {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        loadRooms();
    }, []);

    const loadRooms = async () => {
        setIsLoading(true);

        try {
            const response = await RoomsService.getAll();
            setRooms(response.data);
        } finally {
            setIsLoading(false);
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
        loadRooms,
        createRoom,
        updateRoom,
        deleteRoom,
    };
}

export default useRooms;