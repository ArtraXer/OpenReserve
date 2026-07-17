import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { Room } from '@/types/domain/room';
import RoomActions from '@/features/rooms/components/RoomActions';

interface RoomsTableProps {
    rooms: Room[];
    onEdit: (room: Room) => void;
    onDelete: (room: Room) => void;
}

function RoomsTable({ rooms, onEdit, onDelete }: RoomsTableProps) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Capacidad</TableHead>
                    <TableHead>Ubicación</TableHead>
                    <TableHead className="w-[120px]">Acciones</TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>
                {rooms.map((room) => (
                    <TableRow key={room.id}>
                        <TableCell>{room.name}</TableCell>
                        <TableCell>{room.capacity}</TableCell>
                        <TableCell>{room.location}</TableCell>
                        <TableCell>
                            <RoomActions
                                room={room}
                                onEdit={() => onEdit(room)}
                                onDelete={() => onDelete(room)}
                            />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

export default RoomsTable;