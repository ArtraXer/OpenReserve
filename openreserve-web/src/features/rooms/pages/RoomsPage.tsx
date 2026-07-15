import { useState } from 'react';

import EmptyState from '@/components/common/EmptyState';
import Loader from '@/components/common/Loader';
import PageHeader from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import useRooms from '@/features/rooms/hooks/useRooms';
import CreateRoomDialog from '../components/CreateRoomDialog';
import type { RoomFormData } from '../validators/room.validator';
import RoomService from '@/features/rooms/services/room.service';

function RoomsPage() {
    const { rooms, isLoading } = useRooms();
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);

    const handleCreateRoom = async (data: RoomFormData) => {
        const response = await RoomService.create(data);
        console.log(response);
    }

    if (isLoading) {
        return <Loader />;
    }

    return (
        <>
            <PageHeader
                title="Salas"
                description="Gestiona las salas disponibles."
                actions={
                    <Button onClick={() => setIsDialogOpen(true)}>
                        Nueva sala
                    </Button>
                }
            />

            {rooms.length === 0 && (
                <EmptyState
                    title="No hay salas"
                    description="No se han encontrado salas"
                />
            )}

            <CreateRoomDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSubmit={handleCreateRoom}
            />
        </>
    );
}

export default RoomsPage;