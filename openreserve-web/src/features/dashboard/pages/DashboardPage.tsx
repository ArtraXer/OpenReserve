import { Building2, CalendarDays, Clock, ClipboardList } from 'lucide-react';

import { ReservationStatus } from '@/types/domain/reservation';
import { formatDateTime } from '@/lib/date';

import StatsCard from '@/components/common/StatsCard';
import PageHeader from '@/components/common/PageHeader';
import Section from '@/components/common/Section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import useRooms from '@/features/rooms/hooks/useRooms';
import useReservations from '@/features/reservations/hooks/useReservations';
import ReservationStatusBadge from '@/features/reservations/components/ReservationStatusBadge'
import { useAuth } from '@/features/auth/hooks/useAuth';

function DashboardPage() {
    const { user } = useAuth();
    const { rooms } = useRooms();
    const { reservations } = useReservations();

    const totalRooms = rooms.length;
    const totalReservations = reservations.length;

    const latestReservations = [...reservations]
        .filter(r => new Date(r.startTime) >= new Date())
        .sort(
            (a, b) =>
                new Date(a.startTime).getTime() -
                new Date(b.startTime).getTime()
        )
        .slice(0, 5);

    const confirmedReservations = reservations.filter(r => r.status === ReservationStatus.CONFIRMED).length;
    const cancelledReservations = reservations.filter(r => r.status === ReservationStatus.CANCELLED).length;
    const pendingReservations = reservations.filter(r => r.status === ReservationStatus.PENDING).length;

    return (
        <div>
            <PageHeader
                title="Dashboard"
                description={`¡Buenos días, ${user?.name}! - Aquí tienes un resumen general del sistema.`}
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

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Estado de reservas</CardTitle>
                            <ClipboardList className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span>Confirmadas</span>
                                    <Badge className="bg-green-100 text-green-700 hover:bg-green-200 cursor-default">
                                        {confirmedReservations}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span>Canceladas</span>
                                    <Badge className="bg-red-100 text-red-700 hover:bg-red-200 cursor-default">
                                        {cancelledReservations}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span>Pendientes</span>
                                    <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-200 cursor-default">
                                        {pendingReservations}
                                    </Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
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