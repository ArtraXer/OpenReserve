import request from 'supertest';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Role } from '@prisma/client';

import app from '../../app.js';
import roomService from '../../services/room.service.js';
import jwtService from '../../services/jwt.service.js';
import ConflictError from '../../errors/ConflictError.js';
import NotFoundError from '../../errors/NotFoundError.js';

vi.mock('../../services/room.service.js');

describe('Room Routes Integration Tests', () => {
  let adminToken: string;
  let userToken: string;
  const validRoomId = crypto.randomUUID();

  beforeEach(() => {
    vi.clearAllMocks();
    adminToken = jwtService.generateToken({ id: 'admin-id', role: Role.ADMIN });
    userToken = jwtService.generateToken({ id: 'user-id', role: Role.USER });
  });

  describe('GET /api/v1/rooms', () => {
    it('should return all rooms successfully and return 200', async () => {
      const mockRooms = [
        {
          id: validRoomId,
          name: 'Sala de Conferencias A',
          capacity: 12,
          location: 'Piso 2, Oficina 204',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];

      const mockResult = {
        data: mockRooms,
        pagination: {
          page: 1,
          limit: 10,
          total: mockRooms.length,
          totalPages: 1,
          hasPreviousPage: false,
          hasNextPage: false,
        },
      };

      vi.mocked(roomService.getAll).mockResolvedValue(mockResult as any);

      const response = await request(app)
        .get('/api/v1/rooms');

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        success: true,
        message: 'Salas obtenidas con éxito.',
        data: mockRooms,
        pagination: {
          page: 1,
          limit: 10,
          total: mockRooms.length,
          totalPages: 1,
          hasPreviousPage: false,
          hasNextPage: false,
        },
      });
      expect(roomService.getAll).toHaveBeenCalledTimes(1);
    });
  });

  describe('POST /api/v1/rooms', () => {
    const validRoomData = {
      name: 'Sala de Conferencias B',
      capacity: 10,
      location: 'Piso 1, Ala Oeste',
    };

    it('should create a room successfully when authenticated as ADMIN and return 201', async () => {
      const mockCreatedRoom = {
        id: crypto.randomUUID(),
        ...validRoomData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      vi.mocked(roomService.create).mockResolvedValue(mockCreatedRoom as any);

      const response = await request(app)
        .post('/api/v1/rooms')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(validRoomData);

      expect(response.status).toBe(201);
      expect(response.body).toEqual({
        success: true,
        message: 'Sala creada con éxito.',
        data: mockCreatedRoom,
      });
      expect(roomService.create).toHaveBeenCalledWith(validRoomData);
    });

    it('should return 400 when create room request body is invalid', async () => {
      const invalidData = {
        name: 'S', // demasiado corto
        capacity: -5, // negativo
        location: '', // vacío
      };

      const response = await request(app)
        .post('/api/v1/rooms')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(invalidData);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Petición de validación fallada.');
      expect(response.body.errors).toBeDefined();
      expect(roomService.create).not.toHaveBeenCalled();
    });

    it('should return 401 when not authenticated', async () => {
      const response = await request(app)
        .post('/api/v1/rooms')
        .send(validRoomData);

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Token no proporcionado.');
      expect(roomService.create).not.toHaveBeenCalled();
    });

    it('should return 403 when authenticated as regular USER', async () => {
      const response = await request(app)
        .post('/api/v1/rooms')
        .set('Authorization', `Bearer ${userToken}`)
        .send(validRoomData);

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('No tienes permisos para realizar esta acción.');
      expect(roomService.create).not.toHaveBeenCalled();
    });

    it('should return 409 when the room name already exists', async () => {
      vi.mocked(roomService.create).mockRejectedValue(
        new ConflictError('El nombre de la sala ya existe.')
      );

      const response = await request(app)
        .post('/api/v1/rooms')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(validRoomData);

      expect(response.status).toBe(409);
      expect(response.body).toEqual({
        success: false,
        message: 'El nombre de la sala ya existe.',
      });
    });
  });

  describe('PATCH /api/v1/rooms/:id', () => {
    const updateRoomData = {
      name: 'Sala de Conferencias B Modificada',
      capacity: 15,
    };

    it('should update a room successfully when authenticated as ADMIN and return 200', async () => {
      const mockUpdatedRoom = {
        id: validRoomId,
        name: updateRoomData.name,
        capacity: updateRoomData.capacity,
        location: 'Piso 1, Ala Oeste',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      vi.mocked(roomService.update).mockResolvedValue(mockUpdatedRoom as any);

      const response = await request(app)
        .patch(`/api/v1/rooms/${validRoomId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send(updateRoomData);

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        success: true,
        message: 'Sala actualizada con éxito.',
        data: mockUpdatedRoom,
      });
      expect(roomService.update).toHaveBeenCalledWith(validRoomId, updateRoomData);
    });

    it('should return 400 when room ID is not a valid UUID', async () => {
      const response = await request(app)
        .patch('/api/v1/rooms/invalid-uuid')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(updateRoomData);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Petición de validación fallada.');
      expect(response.body.errors[0].message).toBe('El id de la sala no es válido.');
      expect(roomService.update).not.toHaveBeenCalled();
    });

    it('should return 401 when not authenticated', async () => {
      const response = await request(app)
        .patch(`/api/v1/rooms/${validRoomId}`)
        .send(updateRoomData);

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
      expect(roomService.update).not.toHaveBeenCalled();
    });

    it('should return 403 when authenticated as regular USER', async () => {
      const response = await request(app)
        .patch(`/api/v1/rooms/${validRoomId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send(updateRoomData);

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
      expect(roomService.update).not.toHaveBeenCalled();
    });

    it('should return 404 when the room is not found', async () => {
      vi.mocked(roomService.update).mockRejectedValue(
        new NotFoundError('Sala no encontrada.')
      );

      const response = await request(app)
        .patch(`/api/v1/rooms/${validRoomId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send(updateRoomData);

      expect(response.status).toBe(404);
      expect(response.body).toEqual({
        success: false,
        message: 'Sala no encontrada.',
      });
    });
  });

  describe('DELETE /api/v1/rooms/:id', () => {
    it('should delete a room successfully when authenticated as ADMIN and return 200', async () => {
      const mockDeletedRoom = {
        id: validRoomId,
        name: 'Sala Eliminada',
        capacity: 10,
        location: 'Ubicación',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      vi.mocked(roomService.delete).mockResolvedValue(mockDeletedRoom as any);

      const response = await request(app)
        .delete(`/api/v1/rooms/${validRoomId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        success: true,
        message: 'Sala eliminada con éxito.',
        data: mockDeletedRoom,
      });
      expect(roomService.delete).toHaveBeenCalledWith(validRoomId);
    });

    it('should return 400 when room ID is not a valid UUID', async () => {
      const response = await request(app)
        .delete('/api/v1/rooms/invalid-uuid')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(roomService.delete).not.toHaveBeenCalled();
    });

    it('should return 401 when not authenticated', async () => {
      const response = await request(app)
        .delete(`/api/v1/rooms/${validRoomId}`);

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
      expect(roomService.delete).not.toHaveBeenCalled();
    });

    it('should return 403 when authenticated as regular USER', async () => {
      const response = await request(app)
        .delete(`/api/v1/rooms/${validRoomId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
      expect(roomService.delete).not.toHaveBeenCalled();
    });

    it('should return 404 when the room is not found', async () => {
      vi.mocked(roomService.delete).mockRejectedValue(
        new NotFoundError('Sala no encontrada.')
      );

      const response = await request(app)
        .delete(`/api/v1/rooms/${validRoomId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(404);
      expect(response.body).toEqual({
        success: false,
        message: 'Sala no encontrada.',
      });
    });

    it('should return 409 when the room has active reservations', async () => {
      vi.mocked(roomService.delete).mockRejectedValue(
        new ConflictError('La sala tiene reservas activas.')
      );

      const response = await request(app)
        .delete(`/api/v1/rooms/${validRoomId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(409);
      expect(response.body).toEqual({
        success: false,
        message: 'La sala tiene reservas activas.',
      });
    });
  });
});
