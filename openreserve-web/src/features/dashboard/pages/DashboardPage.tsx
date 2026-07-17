import StatsCard from '@/components/common/StatsCard';
import PageHeader from '@/components/common/PageHeader';
import { Building2, CalendarDays, Clock } from 'lucide-react';
import Section from '@/components/common/Section';

import useRooms from '@/features/rooms/hooks/useRooms';
import useReservations from '@/features/reservations/hooks/useReservations';
import { ReservationStatus } from '@/types/domain/reservation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ReservationStatusBadge from '@/features/reservations/components/ReservationStatusBadge';
import { formatDateTime } from '@/lib/date';

function DashboardPage() {
    const { rooms } = useRooms();
    const { reservations } = useReservations();

    const totalRooms = rooms.length;
    const totalReservations = reservations.length;
    const pendingReservations = reservations.filter(r => r.status === ReservationStatus.PENDING).length;

    const latestReservations = [...reservations]
        .filter(r => new Date(r.startTime) >= new Date())
        .sort(
            (a, b) =>
                new Date(a.startTime).getTime() -
                new Date(b.startTime).getTime()
        )
        .slice(0, 5);

    return (
        <div>
            <PageHeader
                title="Dashboard"
                description="Resumen general del sistema."
            />

            <Section title="Resumen">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <StatsCard
                        title="Salas"
                        value={totalRooms}
                        icon={Building2}
                    />

                    <StatsCard
                        title="Reservas"
                        value={totalReservations}
                        icon={CalendarDays}
                    />

                    <StatsCard
                        title="Reservas Pendientes"
                        value={pendingReservations}
                        icon={Clock}
                    />
                </div>
            </Section>

            <Card className="mt-4">
                <CardHeader>
                    <CardTitle>Últimas Reservas</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {latestReservations.length === 0 ? (
                            <p className="text-muted-foreground">No hay reservas recientes.</p>
                        ) : (
                            latestReservations.map((reservation) => (
                                <div key={reservation.id} className="flex items-center justify-between rounded-lg border p-3">
                                    <div>
                                        <p className="font-medium">{reservation.room.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {reservation.user.name}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm">
                                            {formatDateTime(reservation.startTime)} - {formatDateTime(reservation.endTime)}
                                        </p>
                                        <ReservationStatusBadge status={reservation.status} />
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

export default DashboardPage;