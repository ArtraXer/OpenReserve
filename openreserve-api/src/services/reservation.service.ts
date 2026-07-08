import { Role } from '@prisma/client';

import ReservationRepository from '../repositories/reservation.repository.js';
import RoomRepository from '../repositories/room.repository.js';
import type { CreateReservationData, SafeReservation } from '../types/reservation.types.js';
import NotFoundError from '../errors/NotFoundError.js';
import ConflictError from '../errors/ConflictError.js';
import ForbiddenError from '../errors/ForbiddenError.js';

class ReservationService {
    async create(data: CreateReservationData): Promise<SafeReservation> {
        const room = await RoomRepository.findById(data.roomId);
        if (!room) {
            throw new NotFoundError('Sala no encontrada.');
        }

        const existingReservation = await ReservationRepository.findOverlapping(data.roomId, data.startTime, data.endTime);
        if (existingReservation) {
            throw new ConflictError('La sala ya está reservada en ese horario.');
        }

        return ReservationRepository.create(data);
    };

    async getAll(): Promise<SafeReservation[]> {
        const reservations = await ReservationRepository.findAll();
        return reservations;
    }

    async getById(reservationId: string, userId: string, role: Role): Promise<SafeReservation> {
        const reservation = await ReservationRepository.findById(reservationId);
        if (!reservation) {
            throw new NotFoundError('Reserva no encontrada.');
        }

        if (reservation.userId !== userId && role !== Role.ADMIN) {
            throw new ForbiddenError('No tienes permiso para ver esta reserva.');
        }
        return reservation;
    }

    async getMine(userId: string): Promise<SafeReservation[]> {
        const reservations = await ReservationRepository.findByUserId(userId);
        return reservations;
    }
}

export default new ReservationService();