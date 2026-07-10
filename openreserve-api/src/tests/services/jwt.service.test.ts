import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Role } from "@prisma/client";

import jwtService from "../../services/jwt.service.js";
import UnauthorizedError from "../../errors/UnauthorizedError.js";

describe('JWTService', () => {
    beforeEach(() => {
        process.env.JWT_SECRET = 'test-secret';
        process.env.JWT_EXPIRES_IN = '1h';
    });

    afterEach(() => {
        delete process.env.JWT_SECRET;
        delete process.env.JWT_EXPIRES_IN;
    });

    describe('generateToken', () => {
        it('should generate a valid JWT token', () => {
            const token = jwtService.generateToken({ id: 'user-id', role: Role.USER });

            expect(typeof token).toBe('string');
            expect(token.length).toBeGreaterThan(0);
        });
    });

    describe('verifyToken', () => {
        it('should return the payload for a valid token', async () => {
            const token = jwtService.generateToken({ id: 'user-id', role: Role.USER });
            const payload = jwtService.verifyToken(token);
            expect(payload).toEqual({
                id: 'user-id',
                role: Role.USER,
            });
        });

        it('should throw UnauthorizedError when the token is invalid', () => {
            expect(() => jwtService.verifyToken('invalid-token')).toThrow(UnauthorizedError);
        });

        it('should throw UnauthorizedError when the token is malformed', () => {
            expect(() => jwtService.verifyToken('')).toThrow(UnauthorizedError);
        });
    });
});