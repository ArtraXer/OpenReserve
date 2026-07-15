import EmptyState from '@/components/common/EmptyState';
import Loader from '@/components/common/Loader';
import PageHeader from '@/components/common/PageHeader';
import useRooms from '@/features/rooms/hooks/useRooms';

function RoomsPage() {
    const { rooms, isLoading } = useRooms();

    if (isLoading) {
        return <Loader />;
    }

    return (
        <>
            <PageHeader
                title="Salas"
                description="Gestiona las salas disponibles."
            />

            {rooms.length === 0 && (
                <EmptyState
                    title="No hay salas"
                    description="No se han encontrado salas"
                />
            )}
        </>
    );
}

export default RoomsPage;