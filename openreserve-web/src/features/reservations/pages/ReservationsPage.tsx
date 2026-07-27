import { useState } from 'react';
import { toast } from 'sonner';
import { RotateCcw, Filter, Calendar, User, Building2, Activity } from 'lucide-react';

import Loader from '@/components/common/Loader';
import EmptyState from '@/components/common/EmptyState';
import PageHeader from '@/components/common/PageHeader';
import Section from '@/components/common/Section';
import EnumSelect from '@/components/common/EnumSelect';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import Pagination from '@/components/common/Pagination';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import useReservations from '@/features/reservations/hooks/useReservations';
import { useAuth } from '@/features/auth/hooks/useAuth';

import ReservationsTable from '@/features/reservations/components/ReservationsTable';
import CreateReservationDialog from '@/features/reservations/components/CreateReservationDialog';
import EditReservationDialog from '@/features/reservations/components/EditReservationDialog';

import type { ReservationFormData } from '@/features/reservations/validators/reservation.validator';

import { getReservationStatusLabel, ReservationStatus, type Reservation } from '@/types/domain/reservation';

import type { ReservationFilters } from '@/features/reservations/types/reservation-filters';

function ReservationsPage() {
    const { reservations, pagination, isInitialLoading, filters, setFilters, createReservation, updateReservation, cancelReservation, confirmReservation } = useReservations();
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
    const [reservationToCancel, setReservationToCancel] = useState<Reservation | null>(null);
    const [reservationToConfirm, setReservationToConfirm] = useState<Reservation | null>(null);

    const handleSort = (sortBy: NonNullable<ReservationFilters['sortBy']>) => {
        setFilters(prev => ({
            ...prev,
            page: 1,
            sortBy,
            order: prev.sortBy === sortBy && prev.order === 'asc' ? 'desc' : 'asc',
        }));
    };

    const { isAdmin } = useAuth();

    const users = [
        ...new Map(
            reservations.map((reservation) => [reservation.user.id, reservation.user])
        ).values(),
    ];

    const rooms = [
        ...new Map(
            reservations.map((reservation) => [reservation.room.id, reservation.room])
        ).values(),
    ];

    const statuses = [
        {
            value: "",
            label: "Todos los estados",
        },
        ...Object.values(ReservationStatus).map((status) => ({
            value: status,
            label: getReservationStatusLabel(status),
        }))
    ];

    const handleCreateReservation = async (data: ReservationFormData) => {
        try {
            await createReservation(data);
            toast.success('Reserva creada correctamente.');
            setIsDialogOpen(false);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            }

            throw error;
        }
    }

    const handleUpdateReservation = async (data: ReservationFormData) => {
        try {
            await updateReservation(selectedReservation!.id, data);
            toast.success('Reserva actualizada correctamente.');
            setSelectedReservation(null);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            }

            throw error;
        }
    };

    const handleCancelReservation = async (reservation: Reservation) => {
        try {
            await cancelReservation(reservation.id);
            toast.success('Reserva cancelada correctamente.');
            setReservationToCancel(null);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            }

            throw error;
        }
    };

    const handleConfirmReservation = async (reservation: Reservation) => {
        try {
            await confirmReservation(reservation.id);
            toast.success('Reserva confirmada correctamente.');
            setReservationToConfirm(null);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            }

            throw error;
        }
    };


    if (isInitialLoading) {
        return <Loader />;
    }

    return (
        <>
            <PageHeader
                title="Reservas"
                description="Gestiona las reservas del sistema."
                actions={
                    <Button
                        onClick={() => setIsDialogOpen(true)}
                    >
                        Nueva reserva
                    </Button>
                }
            />

            <Section title="Listado de reservas">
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
                                    setFilters({
                                        page: 1,
                                        status: undefined,
                                        roomId: undefined,
                                        userId: undefined,
                                        startTime: undefined,
                                        endTime: undefined,
                                    });
                                }}
                            >
                                <RotateCcw className="mr-1.5 h-3 w-3" />
                                Limpiar
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                            {isAdmin && (
                                <div className="space-y-0.5">
                                    <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                                        <User className="h-3.5 w-3.5" /> Usuario
                                    </label>
                                    <EnumSelect
                                        value={filters.userId ?? ""}
                                        placeholder="Todos los usuarios"
                                        className="w-56"
                                        options={[
                                            {
                                                value: "",
                                                label: "Todos los usuarios",
                                            },
                                            ...users.map((user) => ({
                                                value: user.id,
                                                label: user.name,
                                            }))
                                        ]}
                                        onChange={(value) =>
                                            setFilters(prev => ({
                                                ...prev,
                                                page: 1,
                                                userId: value || undefined,
                                            }))
                                        }
                                    />
                                </div>
                            )}

                            <div className="space-y-0.5">
                                <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                                    <Building2 className="h-3.5 w-3.5" /> Sala
                                </label>
                                <EnumSelect
                                    value={filters.roomId ?? ""}
                                    placeholder="Todas las salas"
                                    className="w-56"
                                    options={[
                                        {
                                            value: "",
                                            label: "Todas las salas",
                                        },
                                        ...rooms.map((room) => ({
                                            value: room.id,
                                            label: room.name,
                                        }))
                                    ]}
                                    onChange={(value) =>
                                        setFilters(prev => ({
                                            ...prev,
                                            page: 1,
                                            roomId: value || undefined,
                                        }))
                                    }
                                />
                            </div>

                            <div className="space-y-0.5">
                                <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                                    <Activity className="h-3.5 w-3.5" /> Estado
                                </label>
                                <EnumSelect
                                    value={filters.status ?? ""}
                                    placeholder="Todos los estados"
                                    className="w-52"
                                    options={statuses}
                                    onChange={(value) =>
                                        setFilters(prev => ({
                                            ...prev,
                                            page: 1,
                                            status: value as ReservationStatus,
                                        }))
                                    }
                                />
                            </div>

                            <div className="space-y-0.5">
                                <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                                    <Calendar className="h-3.5 w-3.5" /> Desde
                                </label>
                                <Input
                                    type="date"
                                    className="w-48"
                                    value={filters.startTime ?? ""}
                                    onChange={(e) =>
                                        setFilters(prev => ({
                                            ...prev,
                                            page: 1,
                                            startTime: e.target.value || undefined,
                                        }))
                                    }
                                />
                            </div>

                            <div className="space-y-0.5">
                                <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                                    <Calendar className="h-3.5 w-3.5" /> Hasta
                                </label>
                                <Input
                                    type="date"
                                    className="w-48"
                                    value={filters.endTime ?? ""}
                                    onChange={(e) =>
                                        setFilters(prev => ({
                                            ...prev,
                                            page: 1,
                                            endTime: e.target.value || undefined,
                                        }))
                                    }
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {reservations.length === 0 ? (
                    <EmptyState
                        title="No hay reservas"
                        description="No se han encontrado reservas."
                    />
                ) : (
                    <>
                        <Card>
                            <CardContent className="p-0">
                                <ReservationsTable
                                    reservations={reservations}
                                    filters={filters}
                                    onSort={handleSort}
                                    onEdit={setSelectedReservation}
                                    onCancel={setReservationToCancel}
                                    onConfirm={setReservationToConfirm}
                                />
                            </CardContent>
                        </Card>

                        <Pagination
                            page={pagination?.page ?? 1}
                            totalPages={pagination?.totalPages ?? 1}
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

            <CreateReservationDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSubmit={handleCreateReservation}
            />

            <EditReservationDialog
                reservation={selectedReservation}
                onOpenChange={() => setSelectedReservation(null)}
                onSubmit={handleUpdateReservation}
            />

            <ConfirmDialog
                open={reservationToCancel !== null}
                onOpenChange={() => setReservationToCancel(null)}
                title="Cancelar reserva"
                description={`¿Seguro que deseas cancelar la reserva?`}
                confirmText="Anular"
                cancelText="Cancelar"
                onConfirm={() => handleCancelReservation(reservationToCancel!)}
            />

            <ConfirmDialog
                open={reservationToConfirm !== null}
                onOpenChange={() => setReservationToConfirm(null)}
                title="Confirmar reserva"
                description={`¿Seguro que deseas confirmar la reserva?`}
                confirmText="Confirmar"
                cancelText="Cancelar"
                onConfirm={() => handleConfirmReservation(reservationToConfirm!)}
            />
        </>
    );
};

export default ReservationsPage;
