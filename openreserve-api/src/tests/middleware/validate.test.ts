import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import type { Request, Response } from "express";

import { validate } from "../../middlewares/validation.middleware.js";
import { createRoomSchema, roomIdSchema } from "../../validators/room.validator.js";
import ValidationError from "../../errors/ValidationError.js";

describe('validate', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.resetAllMocks();
    });

    describe('body', () => {
        it('should call next() when the request body is valid', () => {
            const req = {
                body: {
                    name: 'Sala 1',
                    capacity: 10,
                    location: 'Primera planta',
                },
            } as Request;

            const res = {
                status: vi.fn().mockReturnThis(),
                json: vi.fn(),
            } as unknown as Response;
            const next = vi.fn();

            validate(createRoomSchema, 'body')(req, res, next);
            expect(next).toHaveBeenCalledTimes(1);

            expect(req.body).toEqual({
                name: 'Sala 1',
                capacity: 10,
                location: 'Primera planta',
            });

            expect(res.status).not.toHaveBeenCalled();
            expect(res.json).not.toHaveBeenCalled();
        });

        it('should throw ValidationError when the request body is invalid', () => {
            const req = {
                body: {
                    name: 'Sala 1',
                    capacity: 'diez',
                    location: 'Primera planta',
                },
            } as Request;

            const res = {} as Response;
            const next = vi.fn();

            expect(() => validate(createRoomSchema)(req, res, next)).toThrow(ValidationError);
            expect(next).not.toHaveBeenCalled();

            expect(req.body).toEqual({
                name: 'Sala 1',
                capacity: 'diez',
                location: 'Primera planta',
            });
        });
    });

    describe('params', () => {
        it('should call next() when the request params are valid', () => {
            const req = {
                params: {
                    id: crypto.randomUUID(),
                },
            } as unknown as Request;

            const res = {} as Response;
            const next = vi.fn();

            validate(roomIdSchema, 'params')(req, res, next);
            expect(next).toHaveBeenCalledTimes(1);

            expect(req.params).toEqual({
                id: expect.any(String),
            });
        });

        it('should throw ValidationError when the request params are invalid', () => {
            const req = {
                params: {
                    id: '123',
                },
            } as unknown as Request;

            const res = {} as Response;
            const next = vi.fn();

            expect(() => validate(createRoomSchema, 'params')(req, res, next)).toThrow(ValidationError);
            expect(next).not.toHaveBeenCalled();

            expect(req.params).toEqual({
                id: '123',
            });
        });
    });
});