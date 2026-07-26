import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import bcrypt from 'bcrypt';

import authService from "../../services/auth.service.js";
import UserRepository from "../../repositories/user.repository.js";
import { userFactory } from "../factories/user.factory.js";
import { Role } from "@prisma/client";
import ConflictError from "../../errors/ConflictError.js";
import UnauthorizedError from "../../errors/UnauthorizedError.js";
import NotFoundError from "../../errors/NotFoundError.js";


vi.mock("../../repositories/user.repository.js");
vi.mock("bcrypt");

describe('AuthService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.resetAllMocks();
    });

    describe('register', () => {
        it('should register a user', async () => {
            const registerData = {
                name: 'John Doe',
                email: 'john@example.com',
                password: '123456',
            };

            const user = userFactory({
                name: registerData.name,
                email: registerData.email,
                passwordHash: 'hashed-password',
            });

            vi.mocked(UserRepository.findByEmail).mockResolvedValue(null);
            vi.spyOn(bcrypt, 'hash').mockImplementation(async () => 'hashed-password');
            vi.mocked(UserRepository.create).mockResolvedValue(user);

            const result = await authService.register(registerData);

            expect(UserRepository.findByEmail).toHaveBeenCalledWith(registerData.email);
            expect(UserRepository.findByEmail).toHaveBeenCalledTimes(1);

            expect(bcrypt.hash).toHaveBeenCalledWith(registerData.password, 12);
            expect(bcrypt.hash).toHaveBeenCalledTimes(1);

            expect(UserRepository.create).toHaveBeenCalledWith({
                name: registerData.name,
                email: registerData.email,
                passwordHash: 'hashed-password',
                role: Role.USER,
            });
            expect(UserRepository.create).toHaveBeenCalledTimes(1);

            const { passwordHash, ...safeUser } = user;
            expect(result).toEqual(safeUser);
        });

        it('should throw ConflictError when the email already exists', async () => {
            const registerData = {
                name: 'John Doe',
                email: 'john@example.com',
                password: '123456',
            };

            vi.mocked(UserRepository.findByEmail).mockResolvedValue(userFactory());

            await expect(authService.register(registerData)).rejects.toThrow(ConflictError);
            expect(UserRepository.create).not.toHaveBeenCalled();
        });

        it('should hash the password before saving it to the database', async () => {
            const registerData = {
                name: 'John Doe',
                email: 'john@example.com',
                password: '123456',
            };

            const user = userFactory({
                name: registerData.name,
                email: registerData.email,
                passwordHash: 'hashed-password',
            });

            vi.mocked(UserRepository.findByEmail).mockResolvedValue(null);
            vi.spyOn(bcrypt, 'hash').mockImplementation(async () => 'hashed-password');
            vi.mocked(UserRepository.create).mockResolvedValue(user);

            await authService.register(registerData);

            expect(bcrypt.hash).toHaveBeenCalledWith(registerData.password, 12);
            expect(UserRepository.create).toHaveBeenCalledWith({
                name: registerData.name,
                email: registerData.email,
                passwordHash: 'hashed-password',
                role: Role.USER,
            });
        });

        it('should create the user with the hashed password', async () => {
            const registerData = {
                name: 'John Doe',
                email: 'john@example.com',
                password: '123456',
            };

            const user = userFactory({
                name: registerData.name,
                email: registerData.email,
                passwordHash: 'hashed-password',
            });

            vi.mocked(UserRepository.findByEmail).mockResolvedValue(null);
            vi.spyOn(bcrypt, 'hash').mockImplementation(async () => 'hashed-password');
            vi.mocked(UserRepository.create).mockResolvedValue(user);

            await authService.register(registerData);

            expect(UserRepository.create).toHaveBeenCalledWith({
                name: registerData.name,
                email: registerData.email,
                passwordHash: 'hashed-password',
                role: Role.USER,
            });
        });
    });

    describe('login', () => {
        it('should login successfully with valid credentials', async () => {
            const loginData = {
                email: 'john@example.com',
                password: '123456',
            };

            const user = userFactory({
                email: loginData.email,
                passwordHash: 'hashed-password',
            });

            vi.mocked(UserRepository.findByEmail).mockResolvedValue(user);
            vi.spyOn(bcrypt, 'compare').mockImplementation(async () => true);

            const result = await authService.login(loginData);

            expect(UserRepository.findByEmail).toHaveBeenCalledWith(loginData.email);
            expect(UserRepository.findByEmail).toHaveBeenCalledTimes(1);

            expect(bcrypt.compare).toHaveBeenCalledWith(loginData.password, 'hashed-password');
            expect(bcrypt.compare).toHaveBeenCalledTimes(1);

            const { passwordHash, ...safeUser } = user;
            expect(result.user).toEqual(safeUser);
            expect(result.token).toBeDefined();
        });

        it('should return a JWT token', async () => {
            const loginData = {
                email: 'john@example.com',
                password: '123456',
            };

            const user = userFactory({
                email: loginData.email,
                passwordHash: 'hashed-password',
            });

            vi.mocked(UserRepository.findByEmail).mockResolvedValue(user);
            vi.spyOn(bcrypt, 'compare').mockImplementation(async () => true);

            const result = await authService.login(loginData);

            expect(result.token).toBeDefined();
            expect(typeof result.token).toBe('string');
        });

        it('should throw UnauthorizedError when the email does not exist', async () => {
            const loginData = {
                email: 'john@example.com',
                password: '123456',
            };

            vi.mocked(UserRepository.findByEmail).mockResolvedValue(null);

            await expect(authService.login(loginData)).rejects.toThrow(UnauthorizedError);
            expect(UserRepository.findByEmail).toHaveBeenCalledWith(loginData.email);
        });

        it('should throw UnauthorizedError when the password is incorrect', async () => {
            const loginData = {
                email: 'john@example.com',
                password: '123456',
            };

            const user = userFactory({
                email: loginData.email,
                passwordHash: 'hashed-password',
            });

            vi.mocked(UserRepository.findByEmail).mockResolvedValue(user);
            vi.spyOn(bcrypt, 'compare').mockImplementation(async () => false);

            await expect(authService.login(loginData)).rejects.toThrow(UnauthorizedError);
            expect(UserRepository.findByEmail).toHaveBeenCalledWith(loginData.email);
            expect(bcrypt.compare).toHaveBeenCalledWith(loginData.password, 'hashed-password');
        });
    });

    describe('getProfile', () => {
        it('should return the user profile', async () => {
            const user = userFactory();

            vi.mocked(UserRepository.findById).mockResolvedValue(user);

            const result = await authService.getProfile(user.id);

            expect(UserRepository.findById).toHaveBeenCalledWith(user.id);
            expect(UserRepository.findById).toHaveBeenCalledTimes(1);

            const { passwordHash, ...safeUser } = user;
            expect(result).toEqual(safeUser);
        });

        it('should throw NotFoundError when the user does not exist', async () => {
            const user = userFactory();

            vi.mocked(UserRepository.findById).mockResolvedValue(null);

            await expect(authService.getProfile(user.id)).rejects.toThrow(NotFoundError);
            expect(UserRepository.findById).toHaveBeenCalledWith(user.id);
            expect(UserRepository.findById).toHaveBeenCalledTimes(1);
        });

        it('should not return the password hash', async () => {
            const user = userFactory();

            vi.mocked(UserRepository.findById).mockResolvedValue(user);

            const result = await authService.getProfile(user.id);

            expect(result).not.toHaveProperty('passwordHash');
        });

        it('should return the user with the correct fields', async () => {
            const user = userFactory();

            vi.mocked(UserRepository.findById).mockResolvedValue(user);

            const result = await authService.getProfile(user.id);

            expect(result).toEqual({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                status: user.status,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt,
            });
        });
    });
});