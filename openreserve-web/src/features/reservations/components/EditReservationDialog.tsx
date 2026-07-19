import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

import type { Reservation } from '@/types/domain/reservation';

import ReservationForm from '@/features/reservations/components/ReservationForm';
import type { ReservationFormData } from '@/features/reservations/validators/reservation.validator';
import { CalendarDays } from 'lucide-react';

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
            <DialogContent className="sm:max-w-3xl">
                <DialogHeader className="space-y-2 border-b border-gray-200 dark:border-gray-700 pb-4">
                    <DialogTitle className="flex items-center gap-2 text-xl">
                        <CalendarDays className="h-5 w-5 text-primary" />
                        Editar reserva
                    </DialogTitle>

                    <DialogDescription>
                        Actualiza la sala, fecha u hora de la reserva.
                    </DialogDescription>
                </DialogHeader>

                <ReservationForm
                    defaultValues={{
                        roomId: reservation?.room.id,
                        startTime: reservation?.startTime,
                        endTime: reservation?.endTime,
                    }}
                    submitLabel="Guardar cambios"
                    onSubmit={handleSubmit}
                    onCancel={() => onOpenChange(false)}
                />
            </DialogContent>
        </Dialog >
    );
}

export default EditReservationDialog;