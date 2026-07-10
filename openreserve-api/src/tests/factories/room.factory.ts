import type { Room } from "@prisma/client";

export function roomFactory(override: Partial<Room> = {}): Room {
    return {
        id: 'room-id',
        name: 'Sala 1',
        capacity: 10,
        location: 'Primera planta',
        createdAt: new Date(),
        updatedAt: new Date(),

        ...override,
    };
}