import dashboardRepository from '../repositories/dashboard.repository.js';
import type { DashboardResponse } from '../types/dashboard.types.js';

class DashboardService {
    async getDashboard(): Promise<DashboardResponse> {
        const [stats, upcomingReservations] = await Promise.all([
            dashboardRepository.getStats(),
            dashboardRepository.getUpcomingReservations(),
        ]);

        return {
            ...stats,
            upcomingReservations,
        };
    }
}

export default new DashboardService();