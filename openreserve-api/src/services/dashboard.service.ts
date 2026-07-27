import dashboardRepository from '../repositories/dashboard.repository.js';

import type {
    ActivityType,
    DashboardActivity,
    DashboardResponse,
} from '../types/dashboard.types.js';

class DashboardService {
    async getDashboard(): Promise<DashboardResponse> {
        const [stats, upcomingReservations, recentData] = await Promise.all([
            dashboardRepository.getStats(),
            dashboardRepository.getUpcomingReservations(),
            dashboardRepository.getRecentData(),
        ]);

        const { users, rooms, reservations } = recentData;

        const userActivities: DashboardActivity[] = users.map(user => ({
            id: `user-${user.id}`,
            type:
                user.createdAt.getTime() === user.updatedAt.getTime()
                    ? 'USER_CREATED'
                    : 'USER_MODIFIED',

            title:
                user.createdAt.getTime() === user.updatedAt.getTime()
                    ? 'Nuevo usuario'
                    : 'Usuario modificado',

            description:
                user.createdAt.getTime() === user.updatedAt.getTime()
                    ? `${user.name} se ha registrado.`
                    : `${user.name} ha sido modificado.`,

            createdAt: user.updatedAt,
        }));

        const roomActivities: DashboardActivity[] = rooms.map(room => ({
            id: `room-${room.id}`,
            type:
                room.createdAt.getTime() === room.updatedAt.getTime()
                    ? 'ROOM_CREATED'
                    : 'ROOM_MODIFIED',

            title:
                room.createdAt.getTime() === room.updatedAt.getTime()
                    ? 'Nueva sala'
                    : 'Sala modificada',

            description:
                room.createdAt.getTime() === room.updatedAt.getTime()
                    ? `${room.name} ha sido creada.`
                    : `${room.name} ha sido modificada.`,

            createdAt: room.updatedAt,
        }));

        const reservationActivities: DashboardActivity[] = reservations.map(reservation => {
            let type: ActivityType;
            let title: string;

            if (reservation.createdAt.getTime() === reservation.updatedAt.getTime()) {
                type = 'RESERVATION_CREATED';
                title = 'Nueva reserva';
            } else {
                switch (reservation.status) {
                    case 'CONFIRMED':
                        type = 'RESERVATION_CONFIRMED';
                        title = 'Reserva confirmada';
                        break;

                    case 'CANCELLED':
                        type = 'RESERVATION_CANCELLED';
                        title = 'Reserva cancelada';
                        break;

                    default:
                        type = 'RESERVATION_MODIFIED';
                        title = 'Reserva modificada';
                }
            }

            return {
                id: `reservation-${reservation.id}`,
                type,
                title,
                description: `${reservation.user.name} · ${reservation.room.name}`,
                createdAt: reservation.updatedAt,
            };
        });

        const activities = [
            ...userActivities,
            ...roomActivities,
            ...reservationActivities,
        ]
            .sort(
                (a, b) =>
                    b.createdAt.getTime() - a.createdAt.getTime(),
            )
            .slice(0, 5);

        return {
            ...stats,
            upcomingReservations,
            activities,
        };
    }
}

export default new DashboardService();