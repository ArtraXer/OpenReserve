import { User2, Building2, CalendarClock } from 'lucide-react';

import { formatRelativeTime, formatTimeRange } from '@/lib/date';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import type { DashboardUpcomingReservation } from '@/features/dashboard/types/dashboard.types';

import ReservationStatusBadge from '@/features/reservations/components/ReservationStatusBadge';

interface UpcomingReservationCardProps {
    reservations: DashboardUpcomingReservation[];
}

function UpcomingReservationCard({ reservations }: UpcomingReservationCardProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <CalendarClock className="h-5 w-5" />
                    Próximas reservas
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                {reservations.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        No hay reservas próximas.
                    </p>
                ) : (
                    reservations.map((reservation) => (
                        <div
                            key={reservation.id}
                            className="flex items-center justify-between rounded-lg border p-3"
                        >
                            <div className="space-y-1">
                                <p className="font-medium flex items-center gap-2">
                                    <Building2 className="h-4 w-4 text-primary/80" />
                                    {reservation.room.name}
                                </p>

                                <p className="text-sm text-muted-foreground flex items-center gap-2">
                                    <User2 className="h-4 w-4 text-primary/80" />
                                    {reservation.user.name}
                                </p>
                            </div>

                            <div className="text-right">
                                <p className="text-sm font-medium">
                                    {formatRelativeTime(new Date(reservation.startTime))}
                                </p>

                                <p className="text-xs text-muted-foreground">
                                    {formatTimeRange(
                                        new Date(reservation.startTime),
                                        new Date(reservation.endTime),
                                    )}
                                </p>

                                <ReservationStatusBadge status={reservation.status} />
                            </div>
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
}

export default UpcomingReservationCard;
