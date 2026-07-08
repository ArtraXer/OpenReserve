import prisma from '../config/prisma.js';
import type { Room } from '@prisma/client';

type CreateRoomData = {
    name: string;
    capacity: number;
    location: string;
};

class RoomRepository {
    async findAll(): Promise<Room[]> {
        return prisma.room.findMany();
    }

    async findById(id: string): Promise<Room | null> {
        return prisma.room.findUnique({
            where: { id },
        });
    }

    async create(data: CreateRoomData): Promise<Room> {
        return prisma.room.create({
            data: {
                name: data.name,
                capacity: data.capacity,
                location: data.location,
            },
        });
    }

    /*async update(id: string, data: Partial<CreateRoomData>): Promise<Room> {
        return prisma.room.update({
            where: { id },
            data,
        });
    }

    async delete(id: string): Promise<Room> {
        return prisma.room.delete({
            where: { id },
        });
    }*/
}

export default new RoomRepository();