import type { Room } from '@prisma/client';

export interface CreateRoomData {
    name: string;
    capacity: number;
    location: string;
}

export type UpdateRoomData = Partial<CreateRoomData>;

export type SafeRoom = Room;