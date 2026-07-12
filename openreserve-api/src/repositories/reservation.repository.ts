import prisma from '../config/prisma.js';
import type { Prisma } from '@prisma/client';
import { ReservationStatus, type Reservation } from '@prisma/client';

import type { CreateReservationData, UpdateReservationData } from '../types/reservation.types.js';

class ReservationRepository {
    async count(where: Prisma.ReservationWhereInput): Promise<number> {
        return prisma.reservation.count({ where });
    }

    async findAll(where: Prisma.ReservationWhereInput, orderBy: Prisma.ReservationOrderByWithRelationInput, skip: number, take: number): Promise<Reservation[]> {
        return prisma.reservation.findMany({
            where,
            orderBy,
            skip,
            take,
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

    async findOverlapping(roomId: string, startTime: Date, endTime: Date, excludeReservationId?: string): Promise<Reservation | null> {
        return prisma.reservation.findFirst({
            where: {
                roomId,
                status: { in: [ReservationStatus.CONFIRMED, ReservationStatus.PENDING] },
                id: excludeReservationId ? { not: excludeReservationId } : undefined,
                startTime: { lt: endTime },
                endTime: { gt: startTime },
            }
        });
    }

    async hasActiveReservations(roomId: string): Promise<boolean> {
        const count = await prisma.reservation.count({
            where: {
                roomId,
            },
        });
        return count > 0;
    }

    async create(data: CreateReservationData): Promise<Reservation> {
        return prisma.reservation.create({
            data,
        });
    }

    async cancel(reservationId: string): Promise<Reservation> {
        return prisma.reservation.update({
            where: { id: reservationId },
            data: {
                status: ReservationStatus.CANCELLED,
            },
        });
    }

    async confirm(reservationId: string): Promise<Reservation> {
        return prisma.reservation.update({
            where: { id: reservationId },
            data: {
                status: ReservationStatus.CONFIRMED,
            },
        });
    }

    async update(reservationId: string, data: UpdateReservationData): Promise<Reservation> {
        return prisma.reservation.update({
            where: { id: reservationId },
            data,
        });
    }
}

export default new ReservationRepository();