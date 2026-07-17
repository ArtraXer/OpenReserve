import prisma from '../config/prisma.js';
import { ReservationStatus, type Prisma, type Reservation, } from '@prisma/client';

import type { CreateReservationData, SafeReservation, UpdateReservationData } from '../types/reservation.types.js';

const reservationInclude = {
    room: true,
    user: {
        select: {
            id: true,
            name: true,
            email: true,
        },
    },
} satisfies Prisma.ReservationInclude;

class ReservationRepository {
    async count(where: Prisma.ReservationWhereInput): Promise<number> {
        return prisma.reservation.count({ where });
    }

    async findAll(where: Prisma.ReservationWhereInput, orderBy: Prisma.ReservationOrderByWithRelationInput, skip: number, take: number): Promise<SafeReservation[]> {
        return prisma.reservation.findMany({
            where,
            orderBy,
            skip,
            take,
            include: reservationInclude,
        });
    }

    async findById(id: string): Promise<SafeReservation | null> {
        return prisma.reservation.findUnique({
            where: { id },
            include: reservationInclude,
        });
    }

    async findByUserId(userId: string): Promise<SafeReservation[]> {
        return prisma.reservation.findMany({
            where: { userId },
            include: reservationInclude,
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

    async create(data: CreateReservationData): Promise<SafeReservation> {
        return prisma.reservation.create({
            data,
            include: reservationInclude,
        });
    }

    async cancel(reservationId: string): Promise<SafeReservation> {
        return prisma.reservation.update({
            where: { id: reservationId },
            data: {
                status: ReservationStatus.CANCELLED,
            },
            include: reservationInclude,
        });
    }

    async confirm(reservationId: string): Promise<SafeReservation> {
        return prisma.reservation.update({
            where: { id: reservationId },
            data: {
                status: ReservationStatus.CONFIRMED,
            },
            include: reservationInclude,
        });
    }

    async update(reservationId: string, data: UpdateReservationData): Promise<SafeReservation> {
        return prisma.reservation.update({
            where: { id: reservationId },
            data,
            include: reservationInclude,
        });
    }
}

export default new ReservationRepository();