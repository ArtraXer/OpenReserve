import NotFoundError from '../errors/NotFoundError.js';
import ConflictError from '../errors/ConflictError.js';
import RoomRepository from '../repositories/room.repository.js';
import type { CreateRoomData, SafeRoom } from '../types/room.types.js';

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
}

export default new RoomService();