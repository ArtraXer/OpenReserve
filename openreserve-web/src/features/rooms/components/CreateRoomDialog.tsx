import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

import RoomForm from '@/features/rooms/components/RoomForm';

import type { RoomFormData } from '@/features/rooms/validators/room.validator';

interface CreateRoomDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (data: RoomFormData) => Promise<void>;
}

function CreateRoomDialog({ open, onOpenChange, onSubmit }: CreateRoomDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Nueva sala</DialogTitle>
                </DialogHeader>

                <RoomForm onSubmit={onSubmit} />
            </DialogContent>
        </Dialog>
    );
}

export default CreateRoomDialog;