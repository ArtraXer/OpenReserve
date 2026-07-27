import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import useDebounce from '@/hooks/useDebounce';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

import EmptyState from '@/components/common/EmptyState';
import Loader from '@/components/common/Loader';
import PageHeader from '@/components/common/PageHeader';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import Section from '@/components/common/Section';
import EnumSelect from '@/components/common/EnumSelect';

import type { Room } from '@/types/domain/room';

import { useAuth } from '@/features/auth/hooks/useAuth';

import useRooms from '@/features/rooms/hooks/useRooms';

import CreateRoomDialog from '@/features/rooms/components/CreateRoomDialog';
import RoomsTable from '@/features/rooms/components/RoomsTable';
import EditRoomDialog from '@/features/rooms/components/EditRoomDialog';

import type { RoomFormData } from '@/features/rooms/validators/room.validator';

function RoomsPage() {
    const { rooms, isInitialLoading, filters, setFilters, createRoom, updateRoom, deleteRoom } = useRooms();
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
    const [roomToDelete, setRoomToDelete] = useState<Room | null>(null);
    const [search, setSearch] = useState(filters.name ?? "");

    const { isAdmin } = useAuth();

    const debouncedSearch = useDebounce(search);

    const locations = [
        ...new Set(rooms.map((room) => room.location)),
    ];

    const locationOptions = [
        {
            value: "",
            label: "Todas las ubicaciones",
        },
        ...locations.map((location) => ({
            value: location,
            label: location,
        })),
    ]

    const handleCreateRoom = async (data: RoomFormData) => {
        try {
            await createRoom(data);
            toast.success('Sala creada correctamente.');
            setIsDialogOpen(false);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            }

            throw error;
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

            throw error;
        }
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

            throw error;
        }
    }

    useEffect(() => {
        setFilters(prev => ({
            ...prev,
            name: debouncedSearch || undefined,
            page: 1,
        }));
    }, [debouncedSearch, setFilters]);

    if (isInitialLoading) {
        return <Loader />;
    }

    return (
        <>
            <PageHeader
                title="Salas"
                description="Gestiona las salas disponibles."
                actions={
                    isAdmin && (
                        <Button
                            onClick={() => {
                                setIsDialogOpen(true)
                            }}
                        >
                            Nueva sala
                        </Button>
                    )}
            />

            <Section title="Listado de salas">
                <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <Input
                        type="text"
                        placeholder="Buscar sala"
                        className='md:max-w-sm'
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <div className="flex gap-2">
                        <EnumSelect
                            value={filters.location ?? ""}
                            placeholder="Ubicación"
                            options={locationOptions}
                            onChange={(value) =>
                                setFilters(prev => ({
                                    ...prev,
                                    page: 1,
                                    location: value || undefined,
                                }))
                            }
                        />

                        <Input
                            type="number"
                            min={1}
                            placeholder="Capacidad mínima"
                            className='w-40'
                            value={filters.capacity ?? ""}
                            onChange={(e) =>
                                setFilters(prev => ({
                                    ...prev,
                                    page: 1,
                                    capacity: e.target.value ? Number(e.target.value) : undefined,
                                }))
                            }
                        />
                    </div>

                    <Button
                        variant="outline"
                        onClick={() => {
                            setSearch("");
                            setFilters({
                                page: 1,
                                name: undefined,
                                location: undefined,
                                capacity: undefined,
                            });
                        }}
                    >
                        Limpiar filtros
                    </Button>
                </div>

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
            </Section>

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
        </>
    );
}

export default RoomsPage;