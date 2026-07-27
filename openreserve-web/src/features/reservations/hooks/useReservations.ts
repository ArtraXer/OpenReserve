import { useEffect, useState } from 'react';

import type { Reservation } from '@/types/domain/reservation';

import ReservationService from '@/features/reservations/services/reservation.service';

import type { CreateReservationRequest, UpdateReservationRequest } from '@/features/reservations/types/create-reservation-request';
import type { ReservationFilters } from '@/features/reservations/types/reservation-filters';

const useReservations = () => {
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [filters, setFilters] = useState<ReservationFilters>({
        page: 1,
        limit: 10,
    });
    const [isInitialLoading, setIsInitialLoading] = useState(true);

    useEffect(() => {
        loadReservations(true);
    }, [filters]);

    const loadReservations = async (showLoader = false) => {
        if (showLoader) {
            setIsLoading(true);
        }

        try {
            const response = await ReservationService.getAll(filters);
            setReservations(response.data);
        } finally {
            setIsLoading(false);
            setIsInitialLoading(false);
        }
    };

    const createReservation = async (data: CreateReservationRequest) => {
        await ReservationService.create(data);
        await loadReservations();
    };

    const updateReservation = async (id: string, data: UpdateReservationRequest) => {
        await ReservationService.update(id, data);
        await loadReservations();
    };

    const cancelReservation = async (id: string) => {
        await ReservationService.cancel(id);
        await loadReservations();
    };

    const confirmReservation = async (id: string) => {
        await ReservationService.confirm(id);
        await loadReservations();
    };

    return {
        reservations,
        isLoading,
        isInitialLoading,
        filters,
        setFilters,
        loadReservations,
        createReservation,
        updateReservation,
        cancelReservation,
        confirmReservation,
    };
}

export default useReservations;