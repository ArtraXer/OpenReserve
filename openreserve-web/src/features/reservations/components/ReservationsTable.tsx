import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

import { getReservationStatusLabel, type Reservation } from '@/types/domain/reservation';
import { formatDateTime } from '@/lib/date';

interface ReservationsTableProps {
    reservations: Reservation[];
}

function ReservationsTable({ reservations }: ReservationsTableProps) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Sala</TableHead>
                    <TableHead>Usuario</TableHead>
                    <TableHead>Fecha de inicio</TableHead>
                    <TableHead>Fecha de fin</TableHead>
                    <TableHead>Estado</TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>
                {reservations.map((reservation) => (
                    <TableRow key={reservation.id}>
                        <TableCell>{reservation.room.name}</TableCell>
                        <TableCell>{reservation.user.name}</TableCell>
                        <TableCell>{formatDateTime(reservation.startTime)}</TableCell>
                        <TableCell>{formatDateTime(reservation.endTime)}</TableCell>
                        <TableCell>{getReservationStatusLabel(reservation.status)}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

export default ReservationsTable;