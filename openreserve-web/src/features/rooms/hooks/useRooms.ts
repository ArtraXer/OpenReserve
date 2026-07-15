import { useEffect, useState } from 'react';

import RoomsService from '@/features/rooms/services/room.service';

import type { Room } from '@/types/domain/room';

function useRooms() {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        async function loadRooms() {
            try {
                const response = await RoomsService.getAll();
                setRooms(response.data);
            } finally {
                setIsLoading(false);
            }
        };

        loadRooms();
    }, []);

    return {
        rooms,
        isLoading,
    };
}

export default useRooms;