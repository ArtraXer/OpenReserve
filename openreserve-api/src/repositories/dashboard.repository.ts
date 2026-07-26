import prisma from "../config/prisma.js";
import type { DashboardActivity, DashboardResponse, DashboardUpcomingReservation } from "../types/dashboard.types.js";

class DashboardRepository {
    async getStats(): Promise<Pick<DashboardResponse, 'stats'>> {
        const [rooms, reservations, users] = await Promise.all([
            prisma.room.count(),
            prisma.reservation.count(),
            prisma.user.count(),
        ]);

        return {
            stats: {
                rooms,
                reservations,
                users,
            },
        };
    }

    async getUpcomingReservations(limit = 5): Promise<DashboardUpcomingReservation[]> {
        return await prisma.reservation.findMany({
            take: limit,
            where: {
                startTime: {
                    gte: new Date()
                }
            },
            select: {
                id: true,
                startTime: true,
                endTime: true,
                status: true,
                room: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                user: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
            orderBy: {
                startTime: "asc",
            },
        });
    }

    async getRecentData() {
        const [users, rooms, reservations] = await Promise.all([
            prisma.user.findMany({
                take: 5,
                orderBy: {
                    updatedAt: 'desc',
                },
                select: {
                    id: true,
                    name: true,
                    createdAt: true,
                    updatedAt: true,
                },
            }),

            prisma.room.findMany({
                take: 5,
                orderBy: {
                    updatedAt: 'desc',
                },
                select: {
                    id: true,
                    name: true,
                    createdAt: true,
                    updatedAt: true,
                },
            }),

            prisma.reservation.findMany({
                take: 5,
                orderBy: {
                    updatedAt: 'desc',
                },
                select: {
                    id: true,
                    status: true,
                    createdAt: true,
                    updatedAt: true,
                    room: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                    user: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            }),
        ]);

        return {
            users,
            rooms,
            reservations,
        };
    }
}

export default new DashboardRepository();