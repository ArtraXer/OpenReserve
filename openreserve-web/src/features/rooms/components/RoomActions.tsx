import { Pencil, Trash2, MoreHorizontal } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';

import { type Room } from '@/types/domain/room';


interface RoomActionsProps {
    room: Room;

    onEdit: (room: Room) => void;
    onDelete: (room: Room) => void;
}

function RoomActions({ room, onEdit, onDelete }: RoomActionsProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger>
                <Button
                    size="icon"
                    variant="ghost"
                >
                    <MoreHorizontal className="w-4 h-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem className="cursor-pointer focus:bg-orange-400" onClick={() => onEdit(room)}>
                    <Pencil className="w-4 h-4" />
                    Editar
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer text-red-600 focus:bg-red-700" onClick={() => onDelete(room)}>
                    <Trash2 className="w-4 h-4" />
                    Eliminar
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export default RoomActions;
