import ReservationRepository from '../repositories/reservation.repository.js';
import RoomRepository from '../repositories/room.repository.js';
import type { CreateReservationData, SafeReservation } from '../types/reservation.types.js';
import NotFoundError from '../errors/NotFoundError.js';
import ValidationError from '../errors/ValidationError.js';
import ConflictError from '../errors/ConflictError.js';

class ReservationService {
    async createReservation(data: CreateReservationData): Promise<SafeReservation> {
        const room = await RoomRepository.findById(data.roomId);
        if (!room) {
            throw new NotFoundError('Sala no encontrada.');
        }

        if (data.startTime >= data.endTime) {
            throw new ValidationError('La fecha de inicio debe ser menor a la fecha de fin.');
        }

        const existingReservation = await ReservationRepository.findOverlapping(data.roomId, data.startTime, data.endTime);
        if (existingReservation) {
            throw new ConflictError('La sala ya está reservada en ese horario.');
        }

        return ReservationRepository.create(data);
    };

    async getAllReservations(): Promise<SafeReservation[]> {
        const reservations = await ReservationRepository.findAll();
        return reservations;
    }

    async getReservationById(id: string): Promise<SafeReservation> {
        const reservation = await ReservationRepository.findById(id);
        if (!reservation) {
            throw new NotFoundError('Reserva no encontrada.');
        }
        return reservation;
    }

    async getMyReservations(userId: string): Promise<SafeReservation[]> {
        const reservations = await ReservationRepository.findByUserId(userId);
        return reservations;
    }
}

export default new ReservationService();