import { useEffect, useState } from 'react';

import ReservationService from '@/features/reservations/services/reservation.service';
import type { Reservation } from '@/types/domain/reservation';
import type { CreateReservationRequest } from '@/features/reservations/types/create-reservation-request';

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

    const createReservation = async (data: CreateReservationRequest) => {
        await ReservationService.create(data);
        await loadReservations();
    };

    return {
        reservations,
        isLoading,
        loadReservations,
        createReservation,
    };
}

export default useReservations;