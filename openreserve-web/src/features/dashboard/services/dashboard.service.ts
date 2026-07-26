import client from '@/api/client';
import { endpoints } from '@/api/endpoints';

import type { ApiResponse } from '@/types/api/api-response';
import type { DashboardResponse } from '../types/dashboard.types';

class DashboardService {
    async getDashboard(): Promise<DashboardResponse> {
        const response = await client.get<ApiResponse<DashboardResponse>>(endpoints.dashboard.getStats);
        return response.data.data;
    }
}

export default new DashboardService();
