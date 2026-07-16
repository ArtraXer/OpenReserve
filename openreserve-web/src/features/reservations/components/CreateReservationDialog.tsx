import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

import ReservationForm from '@/features/reservations/components/ReservationForm';
import type { ReservationFormData } from '@/features/reservations/validators/reservation.validator';

interface CreateReservationDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (data: ReservationFormData) => Promise<void>;
}

function CreateReservationDialog({ open, onOpenChange, onSubmit }: CreateReservationDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Nueva reserva</DialogTitle>
                </DialogHeader>

                <ReservationForm onSubmit={onSubmit} />
            </DialogContent>
        </Dialog>
    );
}

export default CreateReservationDialog;