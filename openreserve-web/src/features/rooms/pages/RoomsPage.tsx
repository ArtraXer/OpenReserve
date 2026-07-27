import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { RotateCcw, Filter, Search, MapPin, Users } from 'lucide-react';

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
import Pagination from '@/components/common/Pagination';

import type { RoomFilters } from '@/features/rooms/types/room-filters';

function RoomsPage() {
    const { rooms, pagination, isInitialLoading, filters, setFilters, createRoom, updateRoom, deleteRoom } = useRooms();
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
    const [roomToDelete, setRoomToDelete] = useState<Room | null>(null);
    const [search, setSearch] = useState(filters.name ?? "");

    const handleSort = (sortBy: NonNullable<RoomFilters['sortBy']>) => {
        setFilters(prev => ({
            ...prev,
            page: 1,
            sortBy,
            order: prev.sortBy === sortBy && prev.order === 'asc' ? 'desc' : 'asc',
        }));
    };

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

    if (isInitialLoading || !pagination) {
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
                <Card className="mb-4 border-muted/60 shadow-xs">
                    <CardContent className="p-3 px-4 space-y-2.5">
                        <div className="flex items-center justify-between border-b pb-1.5">
                            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                <Filter className="h-4 w-4 text-primary" />
                                <span>Filtros de búsqueda</span>
                            </div>

                            <Button
                                variant="outline"
                                size="sm"
                                className="h-7 text-xs px-2.5"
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
                                <RotateCcw className="mr-1.5 h-3 w-3" />
                                Limpiar
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="space-y-0.5">
                                <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                                    <Search className="h-3.5 w-3.5" /> Búsqueda
                                </label>
                                <Input
                                    type="text"
                                    placeholder="Buscar sala..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>

                            <div className="space-y-0.5">
                                <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                                    <MapPin className="h-3.5 w-3.5" /> Ubicación
                                </label>
                                <EnumSelect
                                    value={filters.location ?? ""}
                                    placeholder="Todas las ubicaciones"
                                    options={locationOptions}
                                    onChange={(value) =>
                                        setFilters(prev => ({
                                            ...prev,
                                            page: 1,
                                            location: value || undefined,
                                        }))
                                    }
                                />
                            </div>

                            <div className="space-y-0.5">
                                <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                                    <Users className="h-3.5 w-3.5" /> Capacidad mínima
                                </label>
                                <Input
                                    type="number"
                                    min={1}
                                    placeholder="Ej. 10"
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
                        </div>
                    </CardContent>
                </Card>

                {rooms.length === 0 ? (
                    <EmptyState
                        title="No hay salas"
                        description="No se han encontrado salas"
                    />
                ) : (
                    <>
                        <Card>
                            <CardContent className="p-0">
                                <RoomsTable
                                    rooms={rooms}
                                    filters={filters}
                                    onSort={handleSort}
                                    onEdit={setSelectedRoom}
                                    onDelete={setRoomToDelete}
                                />
                            </CardContent>
                        </Card>

                        <Pagination
                            page={pagination.page}
                            totalPages={pagination.totalPages}
                            onPageChange={(page) =>
                                setFilters(prev => ({
                                    ...prev,
                                    page,
                                }))
                            }
                        />
                    </>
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