import request from 'supertest';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Role } from '@prisma/client';

import app from '../../app.js';
import authService from '../../services/auth.service.js';
import jwtService from '../../services/jwt.service.js';
import ConflictError from '../../errors/ConflictError.js';
import UnauthorizedError from '../../errors/UnauthorizedError.js';

vi.mock('../../services/auth.service.js');

describe('Auth Routes Integration Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('POST /api/v1/auth/register', () => {
    it('should register a new user successfully and return 201', async () => {
      const registerData = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        password: 'Password123',
      };

      const mockUser = {
        id: 'user-id',
        name: registerData.name,
        email: registerData.email,
        role: Role.USER,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      vi.mocked(authService.register).mockResolvedValue(mockUser as any);

      const response = await request(app)
        .post('/api/v1/auth/register')
        .send(registerData);

      expect(response.status).toBe(201);
      expect(response.body).toEqual({
        success: true,
        message: 'Usuario registrado con éxito.',
        data: mockUser,
      });
      expect(authService.register).toHaveBeenCalledWith(registerData);
    });

    it('should return 400 when registration request body is invalid', async () => {
      const invalidData = {
        name: 'J', // demasiado corto
        email: 'invalid-email',
        password: '123', // demasiado corta
      };

      const response = await request(app)
        .post('/api/v1/auth/register')
        .send(invalidData);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Petición de validación fallada.');
      expect(response.body.errors).toBeDefined();
      expect(authService.register).not.toHaveBeenCalled();
    });

    it('should return 409 when the email is already registered', async () => {
      const registerData = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        password: 'Password123',
      };

      vi.mocked(authService.register).mockRejectedValue(
        new ConflictError('El correo electrónico ya está registrado.')
      );

      const response = await request(app)
        .post('/api/v1/auth/register')
        .send(registerData);

      expect(response.status).toBe(409);
      expect(response.body).toEqual({
        success: false,
        message: 'El correo electrónico ya está registrado.',
      });
    });
  });

  describe('POST /api/v1/auth/login', () => {
    it('should log in successfully with valid credentials and return 200', async () => {
      const loginData = {
        email: 'john.doe@example.com',
        password: 'Password123',
      };

      const mockLoginResponse = {
        user: {
          id: 'user-id',
          name: 'John Doe',
          email: loginData.email,
          role: Role.USER,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        token: 'mock-jwt-token',
      };

      vi.mocked(authService.login).mockResolvedValue(mockLoginResponse as any);

      const response = await request(app)
        .post('/api/v1/auth/login')
        .send(loginData);

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        success: true,
        message: 'Inicio de sesión exitoso.',
        data: {
          user: mockLoginResponse.user,
        },
      });
      expect(authService.login).toHaveBeenCalledWith(loginData);
      expect(response.headers["set-cookie"]).toBeDefined();
    });

    it('should return 400 when login request body is invalid', async () => {
      const invalidData = {
        email: 'invalid-email',
        password: '',
      };

      const response = await request(app)
        .post('/api/v1/auth/login')
        .send(invalidData);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Petición de validación fallada.');
      expect(authService.login).not.toHaveBeenCalled();
    });

    it('should return 401 when login credentials are invalid', async () => {
      const loginData = {
        email: 'john.doe@example.com',
        password: 'WrongPassword123',
      };

      vi.mocked(authService.login).mockRejectedValue(
        new UnauthorizedError('Credenciales inválidas.')
      );

      const response = await request(app)
        .post('/api/v1/auth/login')
        .send(loginData);

      expect(response.status).toBe(401);
      expect(response.body).toEqual({
        success: false,
        message: 'Credenciales inválidas.',
      });
    });
  });

  describe('GET /api/v1/auth/me', () => {
    it('should return user profile successfully when authenticated', async () => {
      const token = jwtService.generateToken({ id: 'user-id', role: Role.USER });
      const mockProfile = {
        id: 'user-id',
        name: 'John Doe',
        email: 'john.doe@example.com',
        role: Role.USER,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      vi.mocked(authService.getProfile).mockResolvedValue(mockProfile as any);

      const response = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        success: true,
        message: 'Perfil obtenido con éxito.',
        data: mockProfile,
      });
      expect(authService.getProfile).toHaveBeenCalledWith('user-id');
    });

    it('should return 401 when no token is provided', async () => {
      const response = await request(app)
        .get('/api/v1/auth/me');

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Token no proporcionado.');
      expect(authService.getProfile).not.toHaveBeenCalled();
    });

    it('should return 401 when an invalid token is provided', async () => {
      const response = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', 'Bearer invalid-token');

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Token inválido.');
      expect(authService.getProfile).not.toHaveBeenCalled();
    });
  });
});
