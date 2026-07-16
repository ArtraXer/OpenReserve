import { useState } from 'react';
import { toast } from 'sonner';

import type { Room } from '@/types/domain/room';

import useRooms from '@/features/rooms/hooks/useRooms';
import CreateRoomDialog from '@/features/rooms/components/CreateRoomDialog';
import type { RoomFormData } from '@/features/rooms/validators/room.validator';
import RoomsTable from '@/features/rooms/components/RoomsTable';
import EditRoomDialog from '@/features/rooms/components/EditRoomDialog';

import EmptyState from '@/components/common/EmptyState';
import Loader from '@/components/common/Loader';
import PageHeader from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import Section from '@/components/common/Section';

function RoomsPage() {
    const { rooms, isLoading, createRoom, updateRoom, deleteRoom } = useRooms();
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
    const [roomToDelete, setRoomToDelete] = useState<Room | null>(null);

    const handleCreateRoom = async (data: RoomFormData) => {
        try {
            await createRoom(data);
            toast.success('Sala creada correctamente.');
            setIsDialogOpen(false);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            }
        }
    }

    const handleUpdateRoom = async (data: RoomFormData) => {
        try {
            await updateRoom(selectedRoom!.id, data);
            toast.success('Sala actualizada correctamente.');
            setSelectedRoom(null);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            }
        }
        setSelectedRoom(null);
    }

    const handleDeleteRoom = async (room: Room) => {
        try {
            await deleteRoom(room.id);
            toast.success('Sala eliminada correctamente.');
            setRoomToDelete(null);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            }
        }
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
                    <Button
                        onClick={() => {
                            setIsDialogOpen(true)
                        }}
                    >
                        Nueva sala
                    </Button>
                }
            />

            <Section title="Listado de salas">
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
                                onDelete={setRoomToDelete}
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

                <ConfirmDialog
                    open={roomToDelete !== null}
                    onOpenChange={() => setRoomToDelete(null)}
                    title="Eliminar sala"
                    description={`¿Seguro que deseas eliminar la sala "${roomToDelete?.name}"?`}
                    confirmText="Eliminar"
                    cancelText="Cancelar"
                    onConfirm={() => handleDeleteRoom(roomToDelete!)}
                />
            </Section>
        </>
    );
}

export default RoomsPage;