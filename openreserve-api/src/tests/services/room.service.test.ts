import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

import roomService from "../../services/room.service.js";
import RoomRepository from "../../repositories/room.repository.js";
import ReservationRepository from "../../repositories/reservation.repository.js";
import { roomFactory } from "../factories/room.factory.js";
import NotFoundError from "../../errors/NotFoundError.js";
import ConflictError from "../../errors/ConflictError.js";


vi.mock("../../repositories/room.repository.js");
vi.mock("../../repositories/reservation.repository.js");


describe("RoomService", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.resetAllMocks();
    });

    describe('create', () => {
        it('should create a room', async () => {
            const room = roomFactory();
            const roomData = {
                name: room.name,
                capacity: room.capacity,
                location: room.location,
            };

            vi.mocked(RoomRepository.findByName).mockResolvedValue(null);
            vi.mocked(RoomRepository.create).mockResolvedValue(room);

            const result = await roomService.create(roomData);

            expect(RoomRepository.create).toHaveBeenCalledWith(roomData);
            expect(RoomRepository.create).toHaveBeenCalledTimes(1);
            expect(result).toEqual(room);
        });

        it('should throw ConflictError when the room name already exists', async () => {
            const existingRoom = roomFactory({
                id: 'room-1',
                name: 'Sala 1',
            });

            const otherRoom = roomFactory({
                id: 'room-2',
                name: 'Sala 2',
            });

            const roomData = {
                name: 'Sala 2',
                capacity: 10,
                location: 'Location 2',
            };

            vi.mocked(RoomRepository.findById).mockResolvedValue(existingRoom);
            vi.mocked(RoomRepository.findByName).mockResolvedValue(otherRoom);

            await expect(roomService.create(roomData)).rejects.toThrow(ConflictError);
        });
    });

    describe('getAll', () => {
        it('should return all rooms', async () => {
            const rooms = [roomFactory(), roomFactory()];

            vi.mocked(RoomRepository.findAll).mockResolvedValue(rooms);
            vi.mocked(RoomRepository.count).mockResolvedValue(rooms.length);

            const result = await roomService.getAll({ page: 1, limit: 10, sortBy: 'createdAt', order: 'desc' });

            expect(RoomRepository.findAll).toHaveBeenCalledWith({}, { createdAt: 'desc' }, 0, 10);
            expect(RoomRepository.count).toHaveBeenCalledWith({});
            expect(RoomRepository.findAll).toHaveBeenCalledTimes(1);
            expect(RoomRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: rooms,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: rooms.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });

        it('should return all rooms filtered by name', async () => {
            const rooms = [roomFactory(), roomFactory()];

            vi.mocked(RoomRepository.findAll).mockResolvedValue(rooms);
            vi.mocked(RoomRepository.count).mockResolvedValue(rooms.length);

            const result = await roomService.getAll({ page: 1, limit: 10, sortBy: 'createdAt', order: 'desc', name: 'Sala 1' });

            expect(RoomRepository.findAll).toHaveBeenCalledWith({ name: { contains: 'Sala 1', mode: 'insensitive' } }, { createdAt: 'desc' }, 0, 10);
            expect(RoomRepository.count).toHaveBeenCalledWith({ name: { contains: 'Sala 1', mode: 'insensitive' } });
            expect(RoomRepository.findAll).toHaveBeenCalledTimes(1);
            expect(RoomRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: rooms,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: rooms.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });

        it('should return all rooms filtered by location', async () => {
            const rooms = [roomFactory(), roomFactory()];

            vi.mocked(RoomRepository.findAll).mockResolvedValue(rooms);
            vi.mocked(RoomRepository.count).mockResolvedValue(rooms.length);

            const result = await roomService.getAll({ page: 1, limit: 10, sortBy: 'createdAt', order: 'desc', location: 'Location 1' });

            expect(RoomRepository.findAll).toHaveBeenCalledWith({ location: { contains: 'Location 1', mode: 'insensitive' } }, { createdAt: 'desc' }, 0, 10);
            expect(RoomRepository.count).toHaveBeenCalledWith({ location: { contains: 'Location 1', mode: 'insensitive' } });
            expect(RoomRepository.findAll).toHaveBeenCalledTimes(1);
            expect(RoomRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: rooms,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: rooms.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });

        it('should return all rooms filtered by capacity', async () => {
            const rooms = [roomFactory(), roomFactory()];

            vi.mocked(RoomRepository.findAll).mockResolvedValue(rooms);
            vi.mocked(RoomRepository.count).mockResolvedValue(rooms.length);

            const result = await roomService.getAll({ page: 1, limit: 10, sortBy: 'createdAt', order: 'desc', capacity: 10 });

            expect(RoomRepository.findAll).toHaveBeenCalledWith({ capacity: 10 }, { createdAt: 'desc' }, 0, 10);
            expect(RoomRepository.count).toHaveBeenCalledWith({ capacity: 10 });
            expect(RoomRepository.findAll).toHaveBeenCalledTimes(1);
            expect(RoomRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: rooms,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: rooms.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });

        it('should return all rooms sorted by name', async () => {
            const rooms = [roomFactory(), roomFactory()];

            vi.mocked(RoomRepository.findAll).mockResolvedValue(rooms);
            vi.mocked(RoomRepository.count).mockResolvedValue(rooms.length);

            const result = await roomService.getAll({ page: 1, limit: 10, sortBy: 'name', order: 'desc' });

            expect(RoomRepository.findAll).toHaveBeenCalledWith({}, { name: 'desc' }, 0, 10);
            expect(RoomRepository.count).toHaveBeenCalledWith({});
            expect(RoomRepository.findAll).toHaveBeenCalledTimes(1);
            expect(RoomRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: rooms,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: rooms.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });

        it('should return all rooms sorted by capacity', async () => {
            const rooms = [roomFactory(), roomFactory()];

            vi.mocked(RoomRepository.findAll).mockResolvedValue(rooms);
            vi.mocked(RoomRepository.count).mockResolvedValue(rooms.length);

            const result = await roomService.getAll({ page: 1, limit: 10, sortBy: 'capacity', order: 'desc' });

            expect(RoomRepository.findAll).toHaveBeenCalledWith({}, { capacity: 'desc' }, 0, 10);
            expect(RoomRepository.count).toHaveBeenCalledWith({});
            expect(RoomRepository.findAll).toHaveBeenCalledTimes(1);
            expect(RoomRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: rooms,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: rooms.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });
    });

    describe('getById', () => {
        it('should return the room', async () => {
            const room = roomFactory();
            vi.mocked(RoomRepository.findById).mockResolvedValue(room);

            const result = await roomService.getById(room.id);

            expect(RoomRepository.findById).toHaveBeenCalledWith(room.id);
            expect(result).toEqual(room);
        });

        it('should throw NotFoundError when the room does not exist', async () => {
            vi.mocked(RoomRepository.findById).mockResolvedValue(null);

            await expect(roomService.getById('room-id')).rejects.toThrow(NotFoundError);
            expect(RoomRepository.findById).toHaveBeenCalledWith('room-id');
        });
    });

    describe('update', () => {
        it('should update the room', async () => {
            const room = roomFactory();
            const roomData = {
                name: room.name,
                capacity: room.capacity,
                location: room.location,
            };
            const updatedRoom = { ...room, ...roomData };

            vi.mocked(RoomRepository.findById).mockResolvedValue(room);
            vi.mocked(RoomRepository.update).mockResolvedValue(updatedRoom);

            const result = await roomService.update(room.id, roomData);

            expect(RoomRepository.findById).toHaveBeenCalledWith(room.id);
            expect(RoomRepository.update).toHaveBeenCalledWith(room.id, roomData);
            expect(RoomRepository.update).toHaveBeenCalledTimes(1);
            expect(result).toEqual(updatedRoom);
        });

        it('should throw NotFoundError when the room does not exist', async () => {
            vi.mocked(RoomRepository.findById).mockResolvedValue(null);

            await expect(roomService.update('room-id', {})).rejects.toThrow(NotFoundError);
            expect(RoomRepository.findById).toHaveBeenCalledWith('room-id');
        });

        it('should throw ConflictError when the room name already exists', async () => {
            const existingRoom = roomFactory({
                id: 'room-1',
                name: 'Sala 1',
            });

            const otherRoom = roomFactory({
                id: 'room-2',
                name: 'Sala 2',
            });

            const roomData = {
                name: 'Sala 2',
            };

            vi.mocked(RoomRepository.findById).mockResolvedValue(existingRoom);
            vi.mocked(RoomRepository.findByName).mockResolvedValue(otherRoom);

            await expect(roomService.update(existingRoom.id, roomData)).rejects.toThrow(ConflictError);
            expect(RoomRepository.findById).toHaveBeenCalledWith(existingRoom.id);
        });
    });

    describe('delete', () => {
        it('should delete the room', async () => {
            const room = roomFactory();
            vi.mocked(RoomRepository.findById).mockResolvedValue(room);
            vi.mocked(RoomRepository.delete).mockResolvedValue(room);

            await roomService.delete(room.id);

            expect(RoomRepository.findById).toHaveBeenCalledWith(room.id);
            expect(RoomRepository.delete).toHaveBeenCalledWith(room.id);
            expect(RoomRepository.delete).toHaveBeenCalledTimes(1);
        });

        it('should throw NotFoundError when the room does not exist', async () => {
            vi.mocked(RoomRepository.findById).mockResolvedValue(null);

            await expect(roomService.delete('room-id')).rejects.toThrow(NotFoundError);
            expect(RoomRepository.findById).toHaveBeenCalledWith('room-id');
        });

        it('should throw ConflictError when the room has active reservations', async () => {
            const room = roomFactory();

            vi.mocked(RoomRepository.findById).mockResolvedValue(room);
            vi.mocked(ReservationRepository.hasActiveReservations).mockResolvedValue(true);

            await expect(roomService.delete(room.id)).rejects.toThrow(ConflictError);

            expect(RoomRepository.findById).toHaveBeenCalledWith(room.id);
            expect(ReservationRepository.hasActiveReservations).toHaveBeenCalledWith(room.id);
            expect(RoomRepository.delete).not.toHaveBeenCalled();
        });
    });
});