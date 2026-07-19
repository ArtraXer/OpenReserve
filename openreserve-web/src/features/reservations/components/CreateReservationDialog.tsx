import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

import ReservationForm from '@/features/reservations/components/ReservationForm';
import type { ReservationFormData } from '@/features/reservations/validators/reservation.validator';

interface CreateReservationDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (data: ReservationFormData) => Promise<void>;
    defaultValues?: Partial<ReservationFormData>;
}

function CreateReservationDialog({ open, onOpenChange, onSubmit, defaultValues }: CreateReservationDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader className="space-y-2 border-b border-gray-200 dark:border-gray-700 pb-4">
                    <DialogTitle className="text-xl">Nueva reserva</DialogTitle>
                    <DialogDescription className="text-sm">
                        Crea una nueva reserva con una sala, fecha y hora.
                    </DialogDescription>
                </DialogHeader>

                <ReservationForm
                    onSubmit={onSubmit}
                    defaultValues={defaultValues}
                    onCancel={() => onOpenChange(false)}
                />
            </DialogContent>
        </Dialog>
    );
}

export default CreateReservationDialog;