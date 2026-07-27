import { Users, Building2, CalendarDays } from 'lucide-react';

import DashboardStatCard from '@/features/dashboard/components/DashboardStatCard';

import type { DashboardStats as DashboardStatsType } from '@/features/dashboard/types/dashboard.types';

interface DashboardStatsProps {
    stats: DashboardStatsType;
}

function DashboardStats({ stats }: DashboardStatsProps) {
    return (
        <div className="grid gap-4 md:grid-cols-3">
            <DashboardStatCard
                title="Usuarios"
                value={stats.users}
                icon={<Users className="h-5 w-5" />}
            />
            <DashboardStatCard
                title="Salas"
                value={stats.rooms}
                icon={<Building2 className="h-5 w-5" />}
            />
            <DashboardStatCard
                title="Reservas"
                value={stats.reservations}
                icon={<CalendarDays className="h-5 w-5" />}
            />
        </div>
    );
}

export default DashboardStats;
