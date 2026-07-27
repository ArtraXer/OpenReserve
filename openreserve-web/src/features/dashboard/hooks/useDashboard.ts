import { useState, useEffect, useCallback } from 'react';

import dashboardService from '@/features/dashboard/services/dashboard.service';

import type { DashboardResponse } from '@/features/dashboard/types/dashboard.types';

const useDashboard = () => {
    const [dashboard, setDashboard] = useState<DashboardResponse>({
        stats: {
            users: 0,
            rooms: 0,
            reservations: 0,
        },
        upcomingReservations: [],
        activities: [],
    });
    const [isLoading, setIsLoading] = useState(false);

    const loadDashboard = useCallback(async (showLoader = false) => {
        if (showLoader) {
            setIsLoading(true);
        }

        try {
            const response = await dashboardService.getDashboard();
            setDashboard(response);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadDashboard(true);
    }, [loadDashboard]);

    return {
        dashboard,
        isLoading,
        loadDashboard,
    };
}

export default useDashboard;
