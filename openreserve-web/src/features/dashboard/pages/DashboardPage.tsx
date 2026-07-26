import Loader from '@/components/common/Loader';
import PageHeader from '@/components/common/PageHeader';

import DashboardStats from '@/features/dashboard/components/DashboardStats';
import UpcomingReservationCard from '@/features/dashboard/components/UpcomingReservationsCard';
import RecentActivityCard from '@/features/dashboard/components/RecentActivityCard';

import useDashboard from '@/features/dashboard/hooks/useDashboard';
import { useAuth } from '@/features/auth/hooks/useAuth';

function DashboardPage() {
    const { dashboard, isLoading } = useDashboard();
    const { user } = useAuth();

    if (isLoading) {
        return <Loader />;
    }

    return (
        <div className="mx-auto max-w-screen-xl space-y-6">
            <PageHeader
                title="Dashboard"
                description={`Buenos días, ${user?.name} 👋. Gestiona tus reservas.`}
            />

            <DashboardStats stats={dashboard.stats} />

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <UpcomingReservationCard
                        reservations={dashboard.upcomingReservations}
                    />
                </div>

                <RecentActivityCard
                    activities={dashboard.activities}
                />
            </div>
        </div>
    );
}

export default DashboardPage;