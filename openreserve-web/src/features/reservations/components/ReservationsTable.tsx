import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

import { type Reservation } from '@/types/domain/reservation';

import { stripTime, formatTimeRange } from '@/lib/date';

import ReservationStatusBadge from '@/features/reservations/components/ReservationStatusBadge';
import ReservationActions from '@/features/reservations/components/ReservationActions';

interface ReservationsTableProps {
    reservations: Reservation[];
    onEdit: (reservation: Reservation) => void;
    onCancel: (reservation: Reservation) => void;
    onConfirm: (reservation: Reservation) => void;
}

function ReservationsTable({ reservations, onCancel, onEdit, onConfirm }: ReservationsTableProps) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Sala</TableHead>
                    <TableHead>Usuario</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Horario</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="w-[120px]">Acciones</TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>
                {reservations.map((reservation) => (
                    <TableRow key={reservation.id}>
                        <TableCell>{reservation.room.name}</TableCell>
                        <TableCell>{reservation.user.name}</TableCell>
                        <TableCell>{stripTime(reservation.startTime).toLocaleDateString('es-ES')}</TableCell>
                        <TableCell>{formatTimeRange(reservation.startTime, reservation.endTime)}</TableCell>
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