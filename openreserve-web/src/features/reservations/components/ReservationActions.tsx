import { Pencil, XCircle, CheckCircle, MoreHorizontal } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';

import { type Reservation } from '@/types/domain/reservation';


interface ReservationActionsProps {
    reservation: Reservation;

    onEdit: (reservation: Reservation) => void;
    onConfirm: (reservation: Reservation) => void;
    onCancel: (reservation: Reservation) => void;
}

function ReservationActions({ reservation, onEdit, onConfirm, onCancel }: ReservationActionsProps) {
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
                <DropdownMenuItem className="cursor-pointer focus:bg-orange-400" onClick={() => onEdit(reservation)}>
                    <Pencil className="w-4 h-4" />
                    Editar
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer text-green-600 focus:bg-green-700" onClick={() => onConfirm(reservation)}>
                    <CheckCircle className="w-4 h-4" />
                    Confirmar
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer text-red-600 focus:bg-red-700" onClick={() => onCancel(reservation)}>
                    <XCircle className="w-4 h-4" />
                    Cancelar
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export default ReservationActions;
