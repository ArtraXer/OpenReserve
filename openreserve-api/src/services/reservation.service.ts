import { Prisma, ReservationStatus, Role } from '@prisma/client';

import ReservationRepository from '../repositories/reservation.repository.js';
import RoomRepository from '../repositories/room.repository.js';
import type { CreateReservationData, SafeReservation, UpdateReservationData } from '../types/reservation.types.js';
import NotFoundError from '../errors/NotFoundError.js';
import ConflictError from '../errors/ConflictError.js';
import ForbiddenError from '../errors/ForbiddenError.js';
import type { PaginationResult } from '../types/pagination.types.js';
import PaginationUtils from '../utils/pagination.util.js';
import type { ReservationFilters } from '../validators/filter.validator.js';
import { fi } from 'zod/locales';
import FilterUtils from '../utils/filter.util.js';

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

    async getAll(filters: ReservationFilters): Promise<PaginationResult<SafeReservation>> {

        const { page, limit } = filters;

        const skip = (page - 1) * limit;
        const take = limit;

        const where = FilterUtils.buildReservationFilters(filters);
        const orderBy = FilterUtils.buildSort(filters) as Prisma.ReservationOrderByWithRelationInput;

        const [reservations, total] = await Promise.all([
            ReservationRepository.findAll(where, orderBy, skip, take),
            ReservationRepository.count(where)
        ]);

        return {
            data: reservations,
            pagination: PaginationUtils.buildPaginationMetadata(page, limit, total),
        }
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

    async cancel(reservationId: string, userId: string, role: Role): Promise<SafeReservation> {
        const reservation = await ReservationRepository.findById(reservationId);
        if (!reservation) {
            throw new NotFoundError('Reserva no encontrada.');
        }

        if (reservation.userId !== userId && role !== Role.ADMIN) {
            throw new ForbiddenError('No tienes permiso para cancelar esta reserva.');
        }

        if (reservation.status === ReservationStatus.CANCELLED) {
            throw new ConflictError('La reserva ya está cancelada.');
        }

        const now = new Date();
        if (reservation.startTime < now) {
            throw new ConflictError('No se puede cancelar una reserva que ya ha comenzado.');
        }

        return ReservationRepository.cancel(reservationId);
    }

    async confirm(reservationId: string): Promise<SafeReservation> {
        const reservation = await ReservationRepository.findById(reservationId);
        if (!reservation) {
            throw new NotFoundError('Reserva no encontrada.');
        }

        const now = new Date();
        if (reservation.startTime < now) {
            throw new ConflictError('No se puede confirmar una reserva que ya ha pasado.');
        }

        if (reservation.status === ReservationStatus.CONFIRMED) {
            throw new ConflictError('La reserva ya está confirmada.');
        }

        if (reservation.status === ReservationStatus.CANCELLED) {
            throw new ConflictError('No se puede confirmar la reserva porque está cancelada.');
        }

        return ReservationRepository.confirm(reservationId);
    }

    async update(reservationId: string, userId: string, role: Role, data: UpdateReservationData): Promise<SafeReservation> {
        const existingReservation = await ReservationRepository.findById(reservationId);
        if (!existingReservation) {
            throw new NotFoundError('Reserva no encontrada.');
        }

        if (existingReservation.userId !== userId && role !== Role.ADMIN) {
            throw new ForbiddenError('No tienes permiso para actualizar esta reserva.');
        }

        const roomId = data.roomId ?? existingReservation.roomId;
        const startTime = data.startTime ?? existingReservation.startTime;
        const endTime = data.endTime ?? existingReservation.endTime;

        const existingRoom = await RoomRepository.findById(roomId);
        if (!existingRoom) {
            throw new NotFoundError('Sala no encontrada.');
        }

        if (existingReservation.status !== ReservationStatus.PENDING) {
            throw new ConflictError('Solo se pueden modificar reservas pendientes.');
        }

        const existingOverlap = await ReservationRepository.findOverlapping(roomId, startTime, endTime, reservationId);
        if (existingOverlap) {
            throw new ConflictError('La sala ya está reservada en ese horario.');
        }

        return ReservationRepository.update(reservationId, { roomId, startTime, endTime });
    }
}

export default new ReservationService();