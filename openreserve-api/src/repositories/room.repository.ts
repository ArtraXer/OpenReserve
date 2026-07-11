import prisma from '../config/prisma.js';
import type { Room } from '@prisma/client';

import type { CreateRoomData } from '../types/room.types.js';

class RoomRepository {
    async count(): Promise<number> {
        return prisma.room.count();
    }

    async findAll(skip: number, take: number): Promise<Room[]> {
        return prisma.room.findMany({
            orderBy: {
                createdAt: 'desc',
            },
            skip,
            take,
        });
    }

    async findById(id: string): Promise<Room | null> {
        return prisma.room.findUnique({
            where: { id },
        });
    }

    async findByName(name: string): Promise<Room | null> {
        return prisma.room.findUnique({
            where: { name },
        });
    }

    async create(data: CreateRoomData): Promise<Room> {
        return prisma.room.create({
            data,
        });
    }

    async update(id: string, data: Partial<CreateRoomData>): Promise<Room> {
        return prisma.room.update({
            where: { id },
            data,
        });
    }

    async delete(id: string): Promise<Room> {
        return prisma.room.delete({
            where: { id },
        });
    }
}

export default new RoomRepository();