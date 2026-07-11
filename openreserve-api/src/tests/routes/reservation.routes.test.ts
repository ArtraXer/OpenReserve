import request from 'supertest';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Role, ReservationStatus } from '@prisma/client';

import app from '../../app.js';
import reservationService from '../../services/reservation.service.js';
import jwtService from '../../services/jwt.service.js';
import ConflictError from '../../errors/ConflictError.js';
import NotFoundError from '../../errors/NotFoundError.js';
import ForbiddenError from '../../errors/ForbiddenError.js';

vi.mock('../../services/reservation.service.js');

describe('Reservation Routes Integration Tests', () => {
  let adminToken: string;
  let userToken: string;
  const validReservationId = crypto.randomUUID();
  const validRoomId = crypto.randomUUID();

  beforeEach(() => {
    vi.clearAllMocks();
    adminToken = jwtService.generateToken({ id: 'admin-id', role: Role.ADMIN });
    userToken = jwtService.generateToken({ id: 'user-id', role: Role.USER });
  });

  describe('GET /api/v1/reservations', () => {
    it('should return all reservations successfully when ADMIN and return 200', async () => {
      const mockReservations = [
        {
          id: validReservationId,
          userId: 'user-id',
          roomId: validRoomId,
          startTime: new Date().toISOString(),
          endTime: new Date(Date.now() + 3600000).toISOString(),
          status: ReservationStatus.PENDING,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];

      const mockResult = {
        data: mockReservations,
        pagination: {
          page: 1,
          limit: 10,
          total: mockReservations.length,
          totalPages: 1,
          hasPreviousPage: false,
          hasNextPage: false,
        },
      };

      vi.mocked(reservationService.getAll).mockResolvedValue(mockResult as any);

      const response = await request(app)
        .get('/api/v1/reservations')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        success: true,
        message: 'Reservas obtenidas con éxito.',
        data: mockReservations,
        pagination: {
          page: 1,
          limit: 10,
          total: mockReservations.length,
          totalPages: 1,
          hasPreviousPage: false,
          hasNextPage: false,
        },
      });
      expect(reservationService.getAll).toHaveBeenCalledTimes(1);
    });

    it('should return 403 when authenticated as regular USER', async () => {
      const response = await request(app)
        .get('/api/v1/reservations')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('No tienes permisos para realizar esta acción.');
      expect(reservationService.getAll).not.toHaveBeenCalled();
    });

    it('should return 401 when not authenticated', async () => {
      const response = await request(app)
        .get('/api/v1/reservations');

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Token no proporcionado.');
      expect(reservationService.getAll).not.toHaveBeenCalled();
    });
  });

  describe('POST /api/v1/reservations', () => {
    const startTime = new Date();
    startTime.setDate(startTime.getDate() + 1); // mañana
    const endTime = new Date(startTime.getTime() + 7200000); // 2 horas después

    const validReservationData = {
      roomId: validRoomId,
      startTime: startTime.toISOString(),
      endTime: endTime.toISOString(),
    };

    it('should create a reservation successfully when authenticated and return 201', async () => {
      const mockCreatedReservation = {
        id: validReservationId,
        userId: 'user-id',
        roomId: validRoomId,
        startTime: validReservationData.startTime,
        endTime: validReservationData.endTime,
        status: ReservationStatus.PENDING,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      vi.mocked(reservationService.create).mockResolvedValue(mockCreatedReservation as any);

      const response = await request(app)
        .post('/api/v1/reservations')
        .set('Authorization', `Bearer ${userToken}`)
        .send(validReservationData);

      expect(response.status).toBe(201);
      expect(response.body).toEqual({
        success: true,
        message: 'Reserva creada con éxito.',
        data: mockCreatedReservation,
      });
      expect(reservationService.create).toHaveBeenCalledWith({
        roomId: validReservationData.roomId,
        startTime: expect.any(Date),
        endTime: expect.any(Date),
        userId: 'user-id',
      });
    });

    it('should return 400 when dates are logically invalid (endTime < startTime)', async () => {
      const invalidDatesData = {
        roomId: validRoomId,
        startTime: endTime.toISOString(), // invertidos
        endTime: startTime.toISOString(),
      };

      const response = await request(app)
        .post('/api/v1/reservations')
        .set('Authorization', `Bearer ${userToken}`)
        .send(invalidDatesData);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Petición de validación fallada.');
      expect(response.body.errors[0].message).toBe('La fecha y hora de inicio debe ser anterior a la fecha y hora de fin.');
      expect(reservationService.create).not.toHaveBeenCalled();
    });

    it('should return 400 when duration exceeds 24 hours', async () => {
      const tooLongData = {
        roomId: validRoomId,
        startTime: startTime.toISOString(),
        endTime: new Date(startTime.getTime() + 25 * 60 * 60 * 1000).toISOString(), // 25 horas
      };

      const response = await request(app)
        .post('/api/v1/reservations')
        .set('Authorization', `Bearer ${userToken}`)
        .send(tooLongData);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Petición de validación fallada.');
      expect(response.body.errors[0].message).toBe('La reserva no puede superar las 24 horas.');
      expect(reservationService.create).not.toHaveBeenCalled();
    });

    it('should return 401 when not authenticated', async () => {
      const response = await request(app)
        .post('/api/v1/reservations')
        .send(validReservationData);

      expect(response.status).toBe(401);
      expect(reservationService.create).not.toHaveBeenCalled();
    });
  });

  describe('PATCH /api/v1/reservations/:id', () => {
    const updateData = {
      roomId: validRoomId,
    };

    it('should update a reservation successfully and return 200', async () => {
      const mockUpdatedReservation = {
        id: validReservationId,
        userId: 'user-id',
        roomId: validRoomId,
        startTime: new Date().toISOString(),
        endTime: new Date(Date.now() + 3600000).toISOString(),
        status: ReservationStatus.PENDING,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      vi.mocked(reservationService.update).mockResolvedValue(mockUpdatedReservation as any);

      const response = await request(app)
        .patch(`/api/v1/reservations/${validReservationId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send(updateData);

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        success: true,
        message: 'Reserva actualizada con éxito.',
        data: mockUpdatedReservation,
      });
      expect(reservationService.update).toHaveBeenCalledWith(
        validReservationId,
        'user-id',
        Role.USER,
        updateData
      );
    });

    it('should return 400 when ID parameter is not a valid UUID', async () => {
      const response = await request(app)
        .patch('/api/v1/reservations/invalid-uuid')
        .set('Authorization', `Bearer ${userToken}`)
        .send(updateData);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Petición de validación fallada.');
      expect(response.body.errors[0].message).toBe('El id de la reserva no es válido.');
      expect(reservationService.update).not.toHaveBeenCalled();
    });

    it('should return 403 when updating a reservation that does not belong to the user', async () => {
      vi.mocked(reservationService.update).mockRejectedValue(
        new ForbiddenError('No tienes permisos para modificar esta reserva.')
      );

      const response = await request(app)
        .patch(`/api/v1/reservations/${validReservationId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send(updateData);

      expect(response.status).toBe(403);
      expect(response.body).toEqual({
        success: false,
        message: 'No tienes permisos para modificar esta reserva.',
      });
    });

    it('should return 404 when reservation is not found', async () => {
      vi.mocked(reservationService.update).mockRejectedValue(
        new NotFoundError('Reserva no encontrada.')
      );

      const response = await request(app)
        .patch(`/api/v1/reservations/${validReservationId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send(updateData);

      expect(response.status).toBe(404);
      expect(response.body).toEqual({
        success: false,
        message: 'Reserva no encontrada.',
      });
    });
  });

  describe('PATCH /api/v1/reservations/:id/confirm', () => {
    it('should confirm a reservation successfully when ADMIN and return 200', async () => {
      const mockConfirmedReservation = {
        id: validReservationId,
        status: ReservationStatus.CONFIRMED,
        updatedAt: new Date().toISOString(),
      };

      vi.mocked(reservationService.confirm).mockResolvedValue(mockConfirmedReservation as any);

      const response = await request(app)
        .patch(`/api/v1/reservations/${validReservationId}/confirm`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        success: true,
        message: 'Reserva confirmada con éxito.',
        data: mockConfirmedReservation,
      });
      expect(reservationService.confirm).toHaveBeenCalledWith(validReservationId);
    });

    it('should return 403 when trying to confirm as regular USER', async () => {
      const response = await request(app)
        .patch(`/api/v1/reservations/${validReservationId}/confirm`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('No tienes permisos para realizar esta acción.');
      expect(reservationService.confirm).not.toHaveBeenCalled();
    });
  });

  describe('PATCH /api/v1/reservations/:id/cancel', () => {
    it('should cancel a reservation successfully and return 200', async () => {
      const mockCancelledReservation = {
        id: validReservationId,
        status: ReservationStatus.CANCELLED,
        updatedAt: new Date().toISOString(),
      };

      vi.mocked(reservationService.cancel).mockResolvedValue(mockCancelledReservation as any);

      const response = await request(app)
        .patch(`/api/v1/reservations/${validReservationId}/cancel`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        success: true,
        message: 'Reserva cancelada con éxito.',
        data: mockCancelledReservation,
      });
      expect(reservationService.cancel).toHaveBeenCalledWith(
        validReservationId,
        'user-id',
        Role.USER
      );
    });

    it('should return 409 when attempting to cancel a past reservation', async () => {
      vi.mocked(reservationService.cancel).mockRejectedValue(
        new ConflictError('No se puede cancelar una reserva que ya ha pasado.')
      );

      const response = await request(app)
        .patch(`/api/v1/reservations/${validReservationId}/cancel`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(409);
      expect(response.body).toEqual({
        success: false,
        message: 'No se puede cancelar una reserva que ya ha pasado.',
      });
    });
  });
});
