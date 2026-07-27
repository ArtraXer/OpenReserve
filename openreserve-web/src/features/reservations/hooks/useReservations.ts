import { useCallback, useEffect, useState } from 'react';

import type { Reservation } from '@/types/domain/reservation';
import type { Pagination } from '@/types/api/api-pagination';

import ReservationService from '@/features/reservations/services/reservation.service';

import type { CreateReservationRequest, UpdateReservationRequest } from '@/features/reservations/types/create-reservation-request';
import type { ReservationFilters } from '@/features/reservations/types/reservation-filters';


const useReservations = () => {
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [pagination, setPagination] = useState<Pagination | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [filters, setFilters] = useState<ReservationFilters>({});
    const [isInitialLoading, setIsInitialLoading] = useState(true);

    const loadReservations = useCallback(async (showLoader = false) => {
        if (showLoader) {
            setIsLoading(true);
        }

        try {
            const response = await ReservationService.getAll(filters);
            setReservations(response.data);
            setPagination(response.pagination);
        } finally {
            setIsLoading(false);
            setIsInitialLoading(false);
        }
    }, [filters]);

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

    useEffect(() => {
        loadReservations(true);
    }, [loadReservations]);

    return {
        reservations,
        pagination,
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