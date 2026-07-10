import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import type { Request, Response } from "express";
import { Role } from '@prisma/client'

import { authorize } from "../../middlewares/auth.middleware.js";
import ForbiddenError from "../../errors/ForbiddenError.js";

describe('authorize', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.resetAllMocks();
    });

    it('should allow access when the user has the required role', () => {
        const req = {
            user: {
                id: 'user-id',
                role: Role.USER,
            },
        } as Request;

        const res = {} as Response;
        const next = vi.fn();

        authorize(Role.USER)(req, res, next);

        expect(next).toHaveBeenCalledTimes(1);
    });

    it('should throw ForbiddenError when the user does not have the required role', () => {
        const req = {
            user: {
                id: 'user-id',
                role: Role.USER,
            },
        } as Request;

        const res = {} as Response;
        const next = vi.fn();

        expect(() => authorize(Role.ADMIN)(req, res, next)).toThrow(ForbiddenError);
        expect(next).not.toHaveBeenCalled();
    });
});