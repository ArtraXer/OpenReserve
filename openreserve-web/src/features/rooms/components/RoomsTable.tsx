import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

import type { Room } from '@/types/domain/room';
import type { RoomFilters } from '@/features/rooms/types/room-filters';

import RoomActions from '@/features/rooms/components/RoomActions';
import { useAuth } from '@/features/auth/hooks/useAuth';

interface RoomsTableProps {
    rooms: Room[];
    filters?: RoomFilters;
    onSort?: (field: NonNullable<RoomFilters['sortBy']>) => void;
    onEdit: (room: Room) => void;
    onDelete: (room: Room) => void;
}

function RoomsTable({ rooms, filters, onSort, onEdit, onDelete }: RoomsTableProps) {
    const { isAdmin } = useAuth();

    const renderSortIcon = (field: NonNullable<RoomFilters['sortBy']>) => {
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
                    <TableHead>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="-ml-3 h-8 text-xs font-semibold"
                            onClick={() => onSort?.('name')}
                        >
                            Nombre
                            {renderSortIcon('name')}
                        </Button>
                    </TableHead>
                    <TableHead>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="-ml-3 h-8 text-xs font-semibold"
                            onClick={() => onSort?.('capacity')}
                        >
                            Capacidad
                            {renderSortIcon('capacity')}
                        </Button>
                    </TableHead>
                    <TableHead>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="-ml-3 h-8 text-xs font-semibold"
                            onClick={() => onSort?.('location')}
                        >
                            Ubicación
                            {renderSortIcon('location')}
                        </Button>
                    </TableHead>

                    {isAdmin && (
                        <TableHead className="w-[120px]">Acciones</TableHead>
                    )}
                </TableRow>
            </TableHeader>

            <TableBody>
                {rooms.map((room) => (
                    <TableRow key={room.id}>
                        <TableCell className="font-medium">{room.name}</TableCell>
                        <TableCell>{room.capacity} personas</TableCell>
                        <TableCell>{room.location}</TableCell>
                        {isAdmin && (
                            <TableCell>
                                <RoomActions
                                    room={room}
                                    onEdit={onEdit}
                                    onDelete={onDelete}
                                />
                            </TableCell>
                        )}
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

export default RoomsTable;