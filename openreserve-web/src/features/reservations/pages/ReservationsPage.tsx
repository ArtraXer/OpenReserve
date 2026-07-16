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


function ReservationsPage() {
    const { reservations, isLoading, createReservation } = useReservations();
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);

    const handleCreateReservation = async (data: ReservationFormData) => {
        try {
            await createReservation(data);
            toast.success('Reserva creada correctamente.');
            setIsDialogOpen(false);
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
                            <ReservationsTable reservations={reservations} />
                        </CardContent>
                    </Card>
                )}
            </Section>

            <CreateReservationDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSubmit={handleCreateReservation}
            />
        </>
    );
};

export default ReservationsPage;
