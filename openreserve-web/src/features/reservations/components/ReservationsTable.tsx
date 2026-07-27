import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

import { type Reservation } from '@/types/domain/reservation';
import type { ReservationFilters } from '@/features/reservations/types/reservation-filters';

import { stripTime, formatTimeRange } from '@/lib/date';

import ReservationStatusBadge from '@/features/reservations/components/ReservationStatusBadge';
import ReservationActions from '@/features/reservations/components/ReservationActions';

interface ReservationsTableProps {
    reservations: Reservation[];
    filters?: ReservationFilters;
    onSort?: (field: NonNullable<ReservationFilters['sortBy']>) => void;
    onEdit: (reservation: Reservation) => void;
    onCancel: (reservation: Reservation) => void;
    onConfirm: (reservation: Reservation) => void;
}

function ReservationsTable({ reservations, filters, onSort, onCancel, onEdit, onConfirm }: ReservationsTableProps) {
    const renderSortIcon = (field: NonNullable<ReservationFilters['sortBy']>) => {
        if (filters?.sortBy !== field) {
            return <ArrowUpDown className="ml-1.5 h-3.5 w-3.5 text-muted-foreground/70" />;
        }
        return filters.order === 'asc' ? (
            <ArrowUp className="ml-1.5 h-3.5 w-3.5 text-primary" />
        ) : (
            <ArrowDown className="ml-1.5 h-3.5 w-3.5 text-primary" />
        );
    };

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Sala</TableHead>
                    <TableHead>Usuario</TableHead>
                    <TableHead>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="-ml-3 h-8 text-xs font-semibold"
                            onClick={() => onSort?.('startTime')}
                        >
                            Fecha / Horario
                            {renderSortIcon('startTime')}
                        </Button>
                    </TableHead>
                    <TableHead>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="-ml-3 h-8 text-xs font-semibold"
                            onClick={() => onSort?.('status')}
                        >
                            Estado
                            {renderSortIcon('status')}
                        </Button>
                    </TableHead>
                    <TableHead className="w-[120px]">Acciones</TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>
                {reservations.map((reservation) => (
                    <TableRow key={reservation.id}>
                        <TableCell>{reservation.room.name}</TableCell>
                        <TableCell>{reservation.user.name}</TableCell>
                        <TableCell>
                            <div>
                                <span>{stripTime(reservation.startTime).toLocaleDateString('es-ES')}</span>
                                <span className="text-xs text-muted-foreground ml-2">
                                    ({formatTimeRange(reservation.startTime, reservation.endTime)})
                                </span>
                            </div>
                        </TableCell>
                        <TableCell><ReservationStatusBadge status={reservation.status} /></TableCell>
                        <TableCell>
                            <ReservationActions
                                reservation={reservation}
                                onEdit={() => onEdit(reservation)}
                                onCancel={() => onCancel(reservation)}
                                onConfirm={() => onConfirm(reservation)}
                            />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

export default ReservationsTable;