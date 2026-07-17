import { useState } from 'react';
import { toast } from 'sonner';

import Loader from '@/components/common/Loader';
import EmptyState from '@/components/common/EmptyState';
import PageHeader from '@/components/common/PageHeader';
import Section from '@/components/common/Section';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import useReservations from '@/features/reservations/hooks/useReservations';
import ReservationsTable from '@/features/reservations/components/ReservationsTable';
import CreateReservationDialog from '@/features/reservations/components/CreateReservationDialog';
import type { ReservationFormData } from '@/features/reservations/validators/reservation.validator';
import type { Reservation } from '@/types/domain/reservation';
import EditReservationDialog from '../components/EditReservationDialog';
import ConfirmDialog from '@/components/common/ConfirmDialog';


function ReservationsPage() {
    const { reservations, isLoading, createReservation, updateReservation, cancelReservation, confirmReservation } = useReservations();
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
    const [reservationToCancel, setReservationToCancel] = useState<Reservation | null>(null);
    const [reservationToConfirm, setReservationToConfirm] = useState<Reservation | null>(null);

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


    if (isLoading) {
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
                {reservations.length === 0 ? (
                    <EmptyState
                        title="No hay reservas"
                        description="No se han encontrado reservas."
                    />
                ) : (
                    <Card>
                        <CardContent className="p-0">
                            <ReservationsTable
                                reservations={reservations}
                                onEdit={setSelectedReservation}
                                onCancel={setReservationToCancel}
                                onConfirm={setReservationToConfirm}
                            />
                        </CardContent>
                    </Card>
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
