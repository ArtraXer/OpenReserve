import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

import type { Room } from '@/types/domain/room';

import RoomForm from '@/features/rooms/components/RoomForm';

import type { RoomFormData } from '@/features/rooms/validators/room.validator';

interface EditRoomDialogProps {
    room: Room | null;
    onOpenChange: (open: boolean) => void;
    onSubmit: (data: RoomFormData) => Promise<void>;
}

function EditRoomDialog({ room, onOpenChange, onSubmit }: EditRoomDialogProps) {
    const handleSubmit = async (data: RoomFormData) => {
        await onSubmit(data);
        onOpenChange(false);
    };

    return (
        <Dialog
            open={room !== null}
            onOpenChange={(open) => {
                if (!open) {
                    onOpenChange(false);
                }
            }}
        >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Editar sala</DialogTitle>
                </DialogHeader>

                <RoomForm
                    defaultValues={{
                        name: room?.name,
                        capacity: room?.capacity,
                        location: room?.location,
                    }}
                    submitLabel="Guardar cambios"
                    onSubmit={handleSubmit}
                />
            </DialogContent>
        </Dialog >
    );
}

export default EditRoomDialog;