import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import type { Request, Response } from "express";

import { errorHandler } from "../../middlewares/error.middleware.js";
import AppError from "../../errors/AppError.js";
import ValidationError from "../../errors/ValidationError.js";

describe('errorHandler', () => {
    it('should return the correct status code and message for AppError', () => {
        const error = new AppError(400, 'Error');

        const req = {} as Request;
        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn(),
        } as unknown as Response;
        const next = vi.fn();

        errorHandler(error, req, res, next);
        expect(next).not.toHaveBeenCalled();

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            success: false,
            message: 'Error',
        });
    });

    it('should return validation errors when ValidationError', () => {
        const error = new ValidationError('Error', [
            {
                field: 'name',
                message: 'Error',
            },
            {
                field: 'capacity',
                message: 'Error',
            },
        ]);

        const req = {} as Request;
        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn(),
        } as unknown as Response;
        const next = vi.fn();

        errorHandler(error, req, res, next);
        expect(next).not.toHaveBeenCalled();

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            success: false,
            message: error.message,
            errors: error.errors,
        });
    });

    it('should return 500 response for a unexpected error', () => {
        const error = new Error('Error');

        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => { });

        const req = {} as Request;
        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn(),
        } as unknown as Response;
        const next = vi.fn();

        errorHandler(error, req, res, next);
        expect(next).not.toHaveBeenCalled();

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({
            success: false,
            message: 'Error interno del servidor.',
        });

        consoleSpy.mockRestore();
    });

    it('should log unexpected errors to the console and return 500 response', () => {
        const error = new Error('Unexpected error');

        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => { });

        const req = {} as Request;
        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn(),
        } as unknown as Response;
        const next = vi.fn();

        errorHandler(error, req, res, next);

        expect(consoleSpy).toHaveBeenCalledWith(error);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({
            success: false,
            message: 'Error interno del servidor.',
        });

        expect(next).not.toHaveBeenCalled();

        consoleSpy.mockRestore();
    });
});