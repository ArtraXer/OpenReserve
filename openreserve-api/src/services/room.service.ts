import NotFoundError from '../errors/NotFoundError.js';
import ConflictError from '../errors/ConflictError.js';
import RoomRepository from '../repositories/room.repository.js';
import ReservationRepository from '../repositories/reservation.repository.js';
import type { CreateRoomData, SafeRoom, UpdateRoomData } from '../types/room.types.js';
import type { Room } from '@prisma/client';

class RoomService {
    async getAll(): Promise<SafeRoom[]> {
        const rooms = await RoomRepository.findAll();
        return rooms;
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