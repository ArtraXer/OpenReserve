import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { ReservationStatus, Role } from '@prisma/client';

import reservationService from "../../services/reservation.service.js";
import ReservationRepository from "../../repositories/reservation.repository.js";
import RoomRepository from "../../repositories/room.repository.js";
import { roomFactory } from "../factories/room.factory.js";
import { reservationFactory } from "../factories/reservation.factory.js";
import type { SafeReservation } from "../../types/reservation.types.js";
import ForbiddenError from "../../errors/ForbiddenError.js";
import NotFoundError from "../../errors/NotFoundError.js";
import ConflictError from "../../errors/ConflictError.js";

vi.mock("../../repositories/reservation.repository.js");
vi.mock("../../repositories/room.repository.js");

describe('ReservationService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.resetAllMocks();
    });


    describe('create', () => {
        it('should create a reservation when the data is valid', async () => {
            const room = roomFactory();

            const reservationData = {
                userId: 'user-id',
                roomId: room.id,
                startTime: new Date('2026-07-10T09:00:00Z'),
                endTime: new Date('2026-07-10T11:00:00Z'),
            }

            const reservation = reservationFactory({
                ...reservationData,
            });

            vi.mocked(RoomRepository.findById).mockResolvedValue(room);
            vi.mocked(ReservationRepository.findOverlapping).mockResolvedValue(null);
            vi.mocked(ReservationRepository.create).mockResolvedValue(reservation);

            const result = await reservationService.create(reservationData);

            expect(RoomRepository.findById).toHaveBeenCalledWith(room.id);
            expect(ReservationRepository.findOverlapping).toHaveBeenCalledWith(reservationData.roomId, reservationData.startTime, reservationData.endTime);
            expect(ReservationRepository.create).toHaveBeenCalledWith(reservationData);
            expect(ReservationRepository.create).toHaveBeenCalledTimes(1);
            expect(result).toEqual(reservation);
        });

        it('should throw NotFounError when the room does not exist', async () => {
            const room = roomFactory();

            const reservationData = {
                userId: 'user-id',
                roomId: room.id,
                startTime: new Date('2026-07-10T09:00:00Z'),
                endTime: new Date('2026-07-10T11:00:00Z'),
            }

            vi.mocked(RoomRepository.findById).mockResolvedValue(null);

            await expect(reservationService.create(reservationData)).rejects.toThrow(NotFoundError);
            expect(ReservationRepository.create).not.toHaveBeenCalled();
        });

        it('should throw ConflictError when there is an overlapping reservation', async () => {
            const room = roomFactory();

            const reservationData = {
                userId: 'user-id',
                roomId: room.id,
                startTime: new Date('2026-07-10T09:00:00Z'),
                endTime: new Date('2026-07-10T11:00:00Z'),
            }

            vi.mocked(RoomRepository.findById).mockResolvedValue(room);
            vi.mocked(ReservationRepository.findOverlapping).mockResolvedValue(reservationFactory());

            await expect(reservationService.create(reservationData)).rejects.toThrow(ConflictError);
            expect(ReservationRepository.create).not.toHaveBeenCalled();
        });
    });

    describe('getAll', () => {
        it('should return all reservations', async () => {
            const reservations = [reservationFactory(), reservationFactory()];

            vi.mocked(ReservationRepository.findAll).mockResolvedValue(reservations);
            vi.mocked(ReservationRepository.count).mockResolvedValue(reservations.length);

            const result = await reservationService.getAll({ page: 1, limit: 10, sortBy: 'createdAt', order: 'desc' });

            expect(ReservationRepository.findAll).toHaveBeenCalledTimes(1);
            expect(ReservationRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: reservations,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: reservations.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });

        it('should return all reservations filtered by user id', async () => {
            const reservations = [reservationFactory(), reservationFactory()];

            vi.mocked(ReservationRepository.findAll).mockResolvedValue(reservations);
            vi.mocked(ReservationRepository.count).mockResolvedValue(reservations.length);

            const result = await reservationService.getAll({ page: 1, limit: 10, sortBy: 'createdAt', order: 'desc', userId: 'user-1' });

            expect(ReservationRepository.findAll).toHaveBeenCalledWith({ userId: 'user-1' }, { createdAt: 'desc' }, 0, 10);
            expect(ReservationRepository.count).toHaveBeenCalledWith({ userId: 'user-1' });
            expect(ReservationRepository.findAll).toHaveBeenCalledTimes(1);
            expect(ReservationRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: reservations,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: reservations.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });

        it('should return all reservations filtered by room id', async () => {
            const reservations = [reservationFactory(), reservationFactory()];

            vi.mocked(ReservationRepository.findAll).mockResolvedValue(reservations);
            vi.mocked(ReservationRepository.count).mockResolvedValue(reservations.length);

            const result = await reservationService.getAll({ page: 1, limit: 10, sortBy: 'createdAt', order: 'desc', roomId: 'room-1' });

            expect(ReservationRepository.findAll).toHaveBeenCalledWith({ roomId: 'room-1' }, { createdAt: 'desc' }, 0, 10);
            expect(ReservationRepository.count).toHaveBeenCalledWith({ roomId: 'room-1' });
            expect(ReservationRepository.findAll).toHaveBeenCalledTimes(1);
            expect(ReservationRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: reservations,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: reservations.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });

        it('should return all reservations filtered by status', async () => {
            const reservations = [reservationFactory(), reservationFactory()];

            vi.mocked(ReservationRepository.findAll).mockResolvedValue(reservations);
            vi.mocked(ReservationRepository.count).mockResolvedValue(reservations.length);

            const result = await reservationService.getAll({ page: 1, limit: 10, sortBy: 'createdAt', order: 'desc', status: ReservationStatus.CONFIRMED });

            expect(ReservationRepository.findAll).toHaveBeenCalledWith({ status: ReservationStatus.CONFIRMED }, { createdAt: 'desc' }, 0, 10);
            expect(ReservationRepository.count).toHaveBeenCalledWith({ status: ReservationStatus.CONFIRMED });
            expect(ReservationRepository.findAll).toHaveBeenCalledTimes(1);
            expect(ReservationRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: reservations,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: reservations.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });

        it('should return all reservations filtered by start date', async () => {
            const reservations = [reservationFactory(), reservationFactory()];

            vi.mocked(ReservationRepository.findAll).mockResolvedValue(reservations);
            vi.mocked(ReservationRepository.count).mockResolvedValue(reservations.length);

            const result = await reservationService.getAll({ page: 1, limit: 10, sortBy: 'createdAt', order: 'desc', startTime: new Date('2026-07-10T09:00:00Z') });

            expect(ReservationRepository.findAll).toHaveBeenCalledWith({ startTime: { gte: new Date('2026-07-10T09:00:00Z') } }, { createdAt: 'desc' }, 0, 10);
            expect(ReservationRepository.count).toHaveBeenCalledWith({ startTime: { gte: new Date('2026-07-10T09:00:00Z') } });
            expect(ReservationRepository.findAll).toHaveBeenCalledTimes(1);
            expect(ReservationRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: reservations,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: reservations.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });

        it('should return all reservations filtered by end date', async () => {
            const reservations = [reservationFactory(), reservationFactory()];
            const end = new Date("2026-07-10T11:00:00Z");
            end.setDate(end.getDate() + 1);

            vi.mocked(ReservationRepository.findAll).mockResolvedValue(reservations);
            vi.mocked(ReservationRepository.count).mockResolvedValue(reservations.length);

            const result = await reservationService.getAll({ page: 1, limit: 10, sortBy: 'createdAt', order: 'desc', endTime: new Date('2026-07-10T11:00:00Z') });

            expect(ReservationRepository.findAll).toHaveBeenCalledWith({ startTime: { lt: end } }, { createdAt: "desc" }, 0, 10);
            expect(ReservationRepository.count).toHaveBeenCalledWith({ startTime: { lt: end } });
            expect(ReservationRepository.findAll).toHaveBeenCalledTimes(1);
            expect(ReservationRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: reservations,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: reservations.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });

        it('should return all reservations sorted by start time', async () => {
            const reservations = [reservationFactory(), reservationFactory()];

            vi.mocked(ReservationRepository.findAll).mockResolvedValue(reservations);
            vi.mocked(ReservationRepository.count).mockResolvedValue(reservations.length);

            const result = await reservationService.getAll({ page: 1, limit: 10, sortBy: 'startTime', order: 'desc' });

            expect(ReservationRepository.findAll).toHaveBeenCalledWith({}, { startTime: 'desc' }, 0, 10);
            expect(ReservationRepository.count).toHaveBeenCalledWith({});
            expect(ReservationRepository.findAll).toHaveBeenCalledTimes(1);
            expect(ReservationRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: reservations,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: reservations.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });

        it('should return all reservations sorted by end time', async () => {
            const reservations = [reservationFactory(), reservationFactory()];

            vi.mocked(ReservationRepository.findAll).mockResolvedValue(reservations);
            vi.mocked(ReservationRepository.count).mockResolvedValue(reservations.length);

            const result = await reservationService.getAll({ page: 1, limit: 10, sortBy: 'endTime', order: 'desc' });

            expect(ReservationRepository.findAll).toHaveBeenCalledWith({}, { endTime: 'desc' }, 0, 10);
            expect(ReservationRepository.count).toHaveBeenCalledWith({});
            expect(ReservationRepository.findAll).toHaveBeenCalledTimes(1);
            expect(ReservationRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: reservations,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: reservations.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });

        it('should return all reservations sorted by status', async () => {
            const reservations = [reservationFactory(), reservationFactory()];

            vi.mocked(ReservationRepository.findAll).mockResolvedValue(reservations);
            vi.mocked(ReservationRepository.count).mockResolvedValue(reservations.length);

            const result = await reservationService.getAll({ page: 1, limit: 10, sortBy: 'status', order: 'desc' });

            expect(ReservationRepository.findAll).toHaveBeenCalledWith({}, { status: 'desc' }, 0, 10);
            expect(ReservationRepository.count).toHaveBeenCalledWith({});
            expect(ReservationRepository.findAll).toHaveBeenCalledTimes(1);
            expect(ReservationRepository.count).toHaveBeenCalledTimes(1);
            expect(result).toEqual({
                data: reservations,
                pagination: {
                    page: 1,
                    limit: 10,
                    total: reservations.length,
                    totalPages: 1,
                    hasPreviousPage: false,
                    hasNextPage: false,
                },
            });
        });
    });

    describe('getById', () => {
        it('should return the reservation if the user is the owner', async () => {
            const reservation = reservationFactory({ userId: 'user-1' });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);

            const result = await reservationService.getById(reservation.id, 'user-1', Role.USER);

            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
            expect(result).toEqual(reservation);
        });

        it('should return the reservation when the user is admin', async () => {
            const reservation = reservationFactory({ userId: 'user-1' });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);

            const result = await reservationService.getById(reservation.id, 'another-user', Role.ADMIN);

            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
            expect(result).toEqual(reservation);
        });

        it('should throw NotFounError when the reservation does not exist', async () => {
            vi.mocked(ReservationRepository.findById).mockResolvedValue(null);

            await expect(reservationService.getById('reservation-id', 'user-id', Role.USER)).rejects.toThrow(NotFoundError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith('reservation-id');
        });

        it('should throw ForbiddenError when the user is not the owner and not an admin', async () => {
            const reservation = reservationFactory({ userId: 'user-1' });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);

            await expect(reservationService.getById(reservation.id, 'user-2', Role.USER)).rejects.toThrow(ForbiddenError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
        });
    });

    describe('getMine', () => {
        it('should return all reservations for a user', async () => {
            const reservations = [reservationFactory(), reservationFactory()];
            vi.mocked(ReservationRepository.findByUserId).mockResolvedValue(reservations);

            const result = await reservationService.getMine('user-id');

            expect(ReservationRepository.findByUserId).toHaveBeenCalledTimes(1);
            expect(ReservationRepository.findByUserId).toHaveBeenCalledWith('user-id');
            expect(result).toEqual(reservations);
        });

        it('should return empty array when the user has no reservations', async () => {
            const reservations: SafeReservation[] = [];
            vi.mocked(ReservationRepository.findByUserId).mockResolvedValue(reservations);

            const result = await reservationService.getMine('user-id');

            expect(ReservationRepository.findByUserId).toHaveBeenCalledTimes(1);
            expect(ReservationRepository.findByUserId).toHaveBeenCalledWith('user-id');
            expect(result).toEqual(reservations);
        });
    });

    describe('update', () => {
        it('should update a reservation if the user is the owner', async () => {
            const reservation = reservationFactory();
            const reservationData = {
                startTime: new Date('2026-07-10T11:00:00Z'),
                endTime: new Date('2026-07-10T12:00:00Z'),
            }

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(RoomRepository.findById).mockResolvedValue(roomFactory());
            vi.mocked(ReservationRepository.findOverlapping).mockResolvedValue(null);
            vi.mocked(ReservationRepository.update).mockResolvedValue(reservation);


            const result = await reservationService.update(reservation.id, reservation.userId, Role.USER, reservationData);

            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
            expect(ReservationRepository.update).toHaveBeenCalledWith(reservation.id, { roomId: reservation.roomId, ...reservationData });
            expect(result).toEqual(reservation);
        });

        it('should update a reservation if the user is an admin', async () => {
            const reservation = reservationFactory();
            const reservationData = {
                startTime: new Date('2026-07-10T11:00:00Z'),
                endTime: new Date('2026-07-10T12:00:00Z'),
            }

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(RoomRepository.findById).mockResolvedValue(roomFactory());
            vi.mocked(ReservationRepository.findOverlapping).mockResolvedValue(null);
            vi.mocked(ReservationRepository.update).mockResolvedValue(reservation);


            const result = await reservationService.update(reservation.id, 'another-user', Role.ADMIN, reservationData);

            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
            expect(ReservationRepository.update).toHaveBeenCalledWith(reservation.id, { roomId: reservation.roomId, ...reservationData });
            expect(result).toEqual(reservation);
        });

        it('should throw NotFoundError when the reservation does not exist', async () => {
            vi.mocked(ReservationRepository.findById).mockResolvedValue(null);

            await expect(reservationService.update('reservation-id', 'user-id', Role.USER, {})).rejects.toThrow(NotFoundError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith('reservation-id');
        });

        it('should throw ForbiddenError when the user is not the owner and not an admin', async () => {
            const reservation = reservationFactory({ userId: 'user-1' });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);

            await expect(reservationService.update(reservation.id, 'user-2', Role.USER, {})).rejects.toThrow(ForbiddenError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
        });

        it('should throw NotFounError when the room does not exist', async () => {
            const reservation = reservationFactory();

            const reservationData = {
                roomId: 'new-room-id',
            }

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(RoomRepository.findById).mockResolvedValue(null);

            await expect(reservationService.update(reservation.id, reservation.userId, Role.USER, reservationData)).rejects.toThrow(NotFoundError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);

            expect(RoomRepository.findById).toHaveBeenCalledWith(reservationData.roomId);
            expect(ReservationRepository.findOverlapping).not.toHaveBeenCalled();
            expect(ReservationRepository.update).not.toHaveBeenCalled();
        });

        it('should throw ConflictError when the reservation overlaps with another reservation', async () => {
            const reservation = reservationFactory({ userId: 'user-1' });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(RoomRepository.findById).mockResolvedValue(roomFactory());
            vi.mocked(ReservationRepository.findOverlapping).mockResolvedValue(reservation);

            await expect(reservationService.update(reservation.id, 'user-2', Role.USER, {})).rejects.toThrow(ForbiddenError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);

            expect(ReservationRepository.findOverlapping).not.toHaveBeenCalled();
            expect(ReservationRepository.update).not.toHaveBeenCalled();
        });

        it('should throw ConflictError when the reservation is already confirmed', async () => {
            const reservation = reservationFactory({ userId: 'user-1', status: ReservationStatus.CONFIRMED });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(RoomRepository.findById).mockResolvedValue(roomFactory());
            vi.mocked(ReservationRepository.findOverlapping).mockResolvedValue(null);

            await expect(reservationService.update(reservation.id, reservation.userId, Role.USER, {})).rejects.toThrow(ConflictError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);

            expect(ReservationRepository.findOverlapping).not.toHaveBeenCalled();
            expect(ReservationRepository.update).not.toHaveBeenCalled();
        });

        it('should throw ConflictError when the reservation is already cancelled', async () => {
            const reservation = reservationFactory({ userId: 'user-1', status: ReservationStatus.CANCELLED });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(RoomRepository.findById).mockResolvedValue(roomFactory());
            vi.mocked(ReservationRepository.findOverlapping).mockResolvedValue(null);

            await expect(reservationService.update(reservation.id, reservation.userId, Role.USER, {})).rejects.toThrow(ConflictError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);

            expect(ReservationRepository.findOverlapping).not.toHaveBeenCalled();
            expect(ReservationRepository.update).not.toHaveBeenCalled();
        });
    });

    describe('confirm', () => {
        it('should confirm a reservation if it is not cancelled and has not passed', async () => {
            const reservation = reservationFactory({ status: ReservationStatus.PENDING });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(ReservationRepository.confirm).mockResolvedValue(reservation);

            const result = await reservationService.confirm(reservation.id);

            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
            expect(ReservationRepository.confirm).toHaveBeenCalledWith(reservation.id);
            expect(result).toEqual(reservation);
        });

        it('should throw NotFoundError when the reservation does not exist', async () => {
            vi.mocked(ReservationRepository.findById).mockResolvedValue(null);

            await expect(reservationService.confirm('reservation-id')).rejects.toThrow(NotFoundError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith('reservation-id');
        });

        it('should throw ConflictError when the reservation has already passed', async () => {
            const reservation = reservationFactory({ startTime: new Date(Date.now() - 1000) });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(ReservationRepository.confirm).mockResolvedValue(reservation);

            await expect(reservationService.confirm(reservation.id)).rejects.toThrow(ConflictError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
        });

        it('should throw ConflictError when the reservation is already confirmed', async () => {
            const reservation = reservationFactory({ status: ReservationStatus.CONFIRMED });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(ReservationRepository.confirm).mockResolvedValue(reservation);

            await expect(reservationService.confirm(reservation.id)).rejects.toThrow(ConflictError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
        });

        it('should throw ConflictError when the reservation is already cancelled', async () => {
            const reservation = reservationFactory({ status: ReservationStatus.CANCELLED });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(ReservationRepository.confirm).mockResolvedValue(reservation);

            await expect(reservationService.confirm(reservation.id)).rejects.toThrow(ConflictError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
        });
    });

    describe('cancel', () => {
        it('should cancel a reservation if it is not cancelled and has not passed', async () => {
            const reservation = reservationFactory({ status: ReservationStatus.PENDING });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(ReservationRepository.cancel).mockResolvedValue(reservation);

            const result = await reservationService.cancel(reservation.id, reservation.userId, Role.USER);

            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
            expect(ReservationRepository.cancel).toHaveBeenCalledWith(reservation.id);
            expect(result).toEqual(reservation);
        });

        it('should cancel a reservation if the user is an admin', async () => {
            const reservation = reservationFactory({ status: ReservationStatus.PENDING });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(ReservationRepository.cancel).mockResolvedValue(reservation);

            const result = await reservationService.cancel(reservation.id, 'another-user', Role.ADMIN);

            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
            expect(ReservationRepository.cancel).toHaveBeenCalledWith(reservation.id);
            expect(result).toEqual(reservation);
        });

        it('should throw NotFoundError when the reservation does not exist', async () => {
            vi.mocked(ReservationRepository.findById).mockResolvedValue(null);

            await expect(reservationService.cancel('reservation-id', 'user-id', Role.USER)).rejects.toThrow(NotFoundError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith('reservation-id');
        });

        it('should throw ForbiddenError when the user is not the owner and not an admin', async () => {
            const reservation = reservationFactory({ userId: 'user-1' });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(ReservationRepository.cancel).mockResolvedValue(reservation);

            await expect(reservationService.cancel(reservation.id, 'user-2', Role.USER)).rejects.toThrow(ForbiddenError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
        });

        it('should throw ConflictError when the reservation has already passed', async () => {
            const reservation = reservationFactory({ startTime: new Date(Date.now() - 1000) });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(ReservationRepository.cancel).mockResolvedValue(reservation);

            await expect(reservationService.cancel(reservation.id, reservation.userId, Role.USER)).rejects.toThrow(ConflictError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
        });

        it('should throw ConflictError when the reservation is already cancelled', async () => {
            const reservation = reservationFactory({ status: ReservationStatus.CANCELLED });

            vi.mocked(ReservationRepository.findById).mockResolvedValue(reservation);
            vi.mocked(ReservationRepository.cancel).mockResolvedValue(reservation);

            await expect(reservationService.cancel(reservation.id, reservation.userId, Role.USER)).rejects.toThrow(ConflictError);
            expect(ReservationRepository.findById).toHaveBeenCalledWith(reservation.id);
        });
    });
});