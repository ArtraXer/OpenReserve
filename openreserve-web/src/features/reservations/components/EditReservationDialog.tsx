import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

import type { Reservation } from '@/types/domain/reservation';

import ReservationForm from '@/features/reservations/components/ReservationForm';
import type { ReservationFormData } from '@/features/reservations/validators/reservation.validator';

interface EditReservationDialogProps {
    reservation: Reservation | null;

    onOpenChange: (open: boolean) => void;
    onSubmit: (data: ReservationFormData) => Promise<void>;
}

function EditReservationDialog({ reservation, onOpenChange, onSubmit }: EditReservationDialogProps) {
    const handleSubmit = async (data: ReservationFormData) => {
        await onSubmit(data);
        onOpenChange(false);
    };

    return (
        <Dialog
            open={reservation !== null}
            onOpenChange={(open) => {
                if (!open) {
                    onOpenChange(false);
                }
            }}
        >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Editar reserva</DialogTitle>
                </DialogHeader>

                <ReservationForm
                    defaultValues={{
                        roomId: reservation?.room.id,
                        startTime: reservation?.startTime,
                        endTime: reservation?.endTime,
                    }}
                    submitLabel="Guardar cambios"
                    onSubmit={handleSubmit}
                />
            </DialogContent>
        </Dialog >
    );
}

export default EditReservationDialog;