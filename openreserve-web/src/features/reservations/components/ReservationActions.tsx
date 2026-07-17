import { Pencil, XCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { type Reservation } from '@/types/domain/reservation';


interface ReservationActionsProps {
    reservation: Reservation;

    onCancel: (reservation: Reservation) => void;
    onEdit: (reservation: Reservation) => void;
}

function ReservationActions({ reservation, onCancel, onEdit }: ReservationActionsProps) {
    return (
        <div className="flex gap-2">
            <Button
                size="icon"
                variant="ghost"
                onClick={() => onEdit(reservation)}
            >
                <Pencil className="w-4 h-4" />
            </Button>
            <Button
                size="icon"
                variant="destructive"
                onClick={() => onCancel(reservation)}
            >
                <XCircle className="w-4 h-4" />
            </Button>
        </div>
    );
}

export default ReservationActions;
