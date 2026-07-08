import prisma from '../config/prisma.js';
import type { Reservation } from '@prisma/client';

import type { CreateReservationData } from '../types/reservation.types.js';

class ReservationRepository {
    async findAll(): Promise<Reservation[]> {
        return prisma.reservation.findMany({
            orderBy: {
                createdAt: 'desc',
            }
        });
    }

    async findById(id: string): Promise<Reservation | null> {
        return prisma.reservation.findUnique({
            where: { id },
        });
    }

    async findByUserId(userId: string): Promise<Reservation[]> {
        return prisma.reservation.findMany({
            where: { userId }
        });
    }

    async findOverlapping(roomId: string, startTime: Date, endTime: Date): Promise<Reservation | null> {
        return prisma.reservation.findFirst({
            where: {
                roomId,
                startTime: { lt: endTime },
                endTime: { gt: startTime },
            }
        });
    }

    async create(data: CreateReservationData): Promise<Reservation> {
        return prisma.reservation.create({
            data,
        });
    }
}

export default new ReservationRepository();