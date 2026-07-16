import Loader from '@/components/common/Loader';
import EmptyState from '@/components/common/EmptyState';
import PageHeader from '@/components/common/PageHeader';
import Section from '@/components/common/Section';
import { Card, CardContent } from '@/components/ui/card';

import useReservations from '@/features/reservations/hooks/useReservations';
import ReservationsTable from '@/features/reservations/components/ReservationsTable';


function ReservationsPage() {
    const { reservations, isLoading } = useReservations();

    if (isLoading) {
        return <Loader />;
    }

    return (
        <>
            <PageHeader
                title="Reservas"
                description="Gestiona las reservas del sistema."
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
        </>
    );
};

export default ReservationsPage;
