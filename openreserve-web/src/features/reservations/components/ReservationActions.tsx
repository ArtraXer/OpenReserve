import { Pencil, XCircle, CheckCircle, MoreHorizontal } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';

import { ReservationStatus, type Reservation } from '@/types/domain/reservation';

import { useAuth } from '@/features/auth/hooks/useAuth';


interface ReservationActionsProps {
    reservation: Reservation;

    onEdit: (reservation: Reservation) => void;
    onConfirm: (reservation: Reservation) => void;
    onCancel: (reservation: Reservation) => void;
}

function ReservationActions({ reservation, onEdit, onConfirm, onCancel }: ReservationActionsProps) {
    const { user, isAdmin } = useAuth();

    const canConfirm = isAdmin && reservation.status === ReservationStatus.PENDING;
    const canEdit = (isAdmin || user?.id === reservation.user.id) && reservation.status === ReservationStatus.PENDING;
    const canCancel = reservation.status !== ReservationStatus.CANCELLED;

    const hasActions = canConfirm || canEdit || canCancel;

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

            {hasActions && (
                <DropdownMenuContent align="end">

                    {canEdit && (
                        <DropdownMenuItem className="cursor-pointer focus:bg-orange-400" onClick={() => onEdit(reservation)}>
                            <Pencil className="w-4 h-4" />
                            Editar
                        </DropdownMenuItem>
                    )}

                    {canConfirm && (
                        <DropdownMenuItem className="cursor-pointer text-green-600 focus:bg-green-700" onClick={() => onConfirm(reservation)}>
                            <CheckCircle className="w-4 h-4" />
                            Confirmar
                        </DropdownMenuItem>
                    )}

                    {canCancel && (
                        <DropdownMenuItem className="cursor-pointer text-red-600 focus:bg-red-700" onClick={() => onCancel(reservation)}>
                            <XCircle className="w-4 h-4" />
                            Cancelar
                        </DropdownMenuItem>
                    )}

                </DropdownMenuContent>
            )}
        </DropdownMenu>
    );
}

export default ReservationActions;
