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

    async getRecentActivity(): Promise<DashboardActivity[]> {
        const users = await prisma.user.findMany({
            take: 3,
            orderBy: {
                createdAt: "desc",
            },
            select: {
                id: true,
                name: true,
                createdAt: true,
            },
        });

        const userActivities: DashboardActivity[] = users.map(user => ({
            id: user.id,
            type: "USER_CREATED",
            title: "Nuevo usuario",
            description: `${user.name} se ha registrado.`,
            createdAt: user.createdAt,
        }));

        return userActivities;
    }
}

export default new DashboardRepository();