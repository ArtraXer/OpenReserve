import { useState } from 'react';

import EmptyState from '@/components/common/EmptyState';
import Loader from '@/components/common/Loader';
import PageHeader from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import useRooms from '@/features/rooms/hooks/useRooms';
import CreateRoomDialog from '@/features/rooms/components/CreateRoomDialog';
import type { RoomFormData } from '@/features/rooms/validators/room.validator';
import RoomsTable from '@/features/rooms/components/RoomsTable';
import { Card, CardContent } from '@/components/ui/card';
import type { Room } from '@/types/domain/room';
import EditRoomDialog from '@/features/rooms/components/EditRoomDialog';

function RoomsPage() {
    const { rooms, isLoading, createRoom, updateRoom } = useRooms();
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

    const handleCreateRoom = async (data: RoomFormData) => {
        await createRoom(data);
        setIsDialogOpen(false);
    }

    const handleUpdateRoom = async (data: RoomFormData) => {
        await updateRoom(selectedRoom!.id, data);
        setSelectedRoom(null);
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

            {rooms.length === 0 ? (
                <EmptyState
                    title="No hay salas"
                    description="No se han encontrado salas"
                />
            ) : (
                <Card>
                    <CardContent className="p-0">
                        <RoomsTable
                            rooms={rooms}
                            onEdit={setSelectedRoom}
                        />
                    </CardContent>
                </Card>
            )}

            <CreateRoomDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSubmit={handleCreateRoom}
            />

            <EditRoomDialog
                room={selectedRoom}
                onOpenChange={() => setSelectedRoom(null)}
                onSubmit={handleUpdateRoom}
            />
        </>
    );
}

export default RoomsPage;