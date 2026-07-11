import type { Prisma, Room } from '@prisma/client';

import NotFoundError from '../errors/NotFoundError.js';
import ConflictError from '../errors/ConflictError.js';
import RoomRepository from '../repositories/room.repository.js';
import ReservationRepository from '../repositories/reservation.repository.js';
import type { CreateRoomData, SafeRoom, UpdateRoomData } from '../types/room.types.js';
import type { PaginationResult } from '../types/pagination.types.js';
import PaginationUtils from '../utils/pagination.util.js';
import type { RoomFilters } from '../validators/filter.validator.js';

class RoomService {
    async getAll(filters: RoomFilters): Promise<PaginationResult<SafeRoom>> {
        const { page, limit, name, location, capacity } = filters;

        const skip = (page - 1) * limit;
        const take = limit;

        const where: Prisma.RoomWhereInput = {};

        if (name) {
            where.name = { contains: name, mode: 'insensitive' };
        }

        if (location) {
            where.location = { contains: location, mode: 'insensitive' };
        }

        if (capacity) {
            where.capacity = capacity;
        }

        const [rooms, total] = await Promise.all([
            RoomRepository.findAll(where, skip, take),
            RoomRepository.count(where),
        ]);

        return {
            data: rooms,
            pagination: PaginationUtils.buildPaginationMetadata(page, limit, total),
        };
    }

    async getById(id: string): Promise<SafeRoom | null> {
        const room = await RoomRepository.findById(id);

        if (!room) {
            throw new NotFoundError('Sala no encontrada.');
        }

        return room;
    }

    async create(data: CreateRoomData): Promise<SafeRoom> {
        const existingRoom = await RoomRepository.findByName(data.name);

        if (existingRoom) {
            throw new ConflictError('La sala ya está registrada.');
        }

        return RoomRepository.create(data);
    }

    async update(id: string, data: Partial<UpdateRoomData>): Promise<Room> {
        const existingRoom = await RoomRepository.findById(id);

        if (!existingRoom) {
            throw new NotFoundError('Sala no encontrada.');
        }

        if (data.name && data.name !== existingRoom.name) {
            const roomWithNewName = await RoomRepository.findByName(data.name);
            if (roomWithNewName) {
                throw new ConflictError('Ya existe otra sala con el nuevo nombre.');
            }
        }

        return RoomRepository.update(id, data);
    }

    async delete(id: string): Promise<SafeRoom> {
        const existingRoom = await RoomRepository.findById(id);

        if (!existingRoom) {
            throw new NotFoundError('Sala no encontrada.');
        }

        const hasActiveReservations = await ReservationRepository.hasActiveReservations(id);
        if (hasActiveReservations) {
            throw new ConflictError('No se puede eliminar una sala con reservas asociadas.');
        }

        return RoomRepository.delete(id);
    }
}

export default new RoomService();