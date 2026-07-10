import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import type { Request, Response } from "express";

import { authenticate } from "../../middlewares/auth.middleware.js";
import { Role } from "@prisma/client";
import jwtService from "../../services/jwt.service.js";
import UnauthorizedError from "../../errors/UnauthorizedError.js";

vi.mock("../../services/jwt.service.js");

describe("authenticate", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.resetAllMocks();
    });

    it('should authenticate the user with a valid token', () => {
        const payload = {
            id: 'user-id',
            role: Role.USER,
        };

        const req = {
            headers: {
                authorization: 'Bearer valid-token',
            },
        } as Request;

        const res = {} as Response;
        const next = vi.fn();

        vi.mocked(jwtService.verifyToken).mockReturnValue(payload);

        authenticate(req, res, next);

        expect(jwtService.verifyToken).toHaveBeenCalledWith('valid-token');
        expect(jwtService.verifyToken).toHaveBeenCalledTimes(1);

        expect(req.user).toEqual(payload);
        expect(next).toHaveBeenCalledTimes(1);
    });

    it('should throw Unauthorized when the authorization header is missing', () => {
        const req = {
            headers: {},
        } as Request;

        const res = {} as Response;
        const next = vi.fn();

        expect(() => authenticate(req, res, next)).toThrow(UnauthorizedError);
        expect(next).not.toHaveBeenCalled();
    });

    it('should throw Unauthorized when the authorization header is invalid', () => {
        const req = {
            headers: {
                authorization: 'invalid-token',
            },
        } as Request;

        const res = {} as Response;
        const next = vi.fn();

        expect(() => authenticate(req, res, next)).toThrow(UnauthorizedError);
        expect(next).not.toHaveBeenCalled();
    });

    it('should throw Unauthorized when the token is invalid', () => {
        const req = {
            headers: {
                authorization: 'Bearer invalid-token',
            },
        } as Request;

        const res = {} as Response;
        const next = vi.fn();

        vi.mocked(jwtService.verifyToken).mockImplementation(() => {
            throw new UnauthorizedError('Token inválido.');
        });

        expect(() => authenticate(req, res, next)).toThrow(UnauthorizedError);
        expect(next).not.toHaveBeenCalled();
    });
});