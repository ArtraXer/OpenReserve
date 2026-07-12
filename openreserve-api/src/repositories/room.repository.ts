import prisma from '../config/prisma.js';
import type { Prisma } from '@prisma/client';
import type { Room } from '@prisma/client';

import type { CreateRoomData } from '../types/room.types.js';


class RoomRepository {
    async count(where: Prisma.RoomWhereInput): Promise<number> {
        return prisma.room.count({ where });
    }

    async findAll(where: Prisma.RoomWhereInput, skip: number, take: number): Promise<Room[]> {
        return prisma.room.findMany({
            where,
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