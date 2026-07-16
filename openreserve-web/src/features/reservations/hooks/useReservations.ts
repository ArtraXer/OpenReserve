import { useEffect, useState } from 'react';

import ReservationService from '@/features/reservations/services/reservation.service';
import type { Reservation } from '@/types/domain/reservation';

const useReservations = () => {
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        loadReservations();
    }, []);

    const loadReservations = async () => {
        setIsLoading(true);

        try {
            const response = await ReservationService.getAll();
            setReservations(response.data);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        reservations,
        isLoading,
        loadReservations,
    };
}

export default useReservations;