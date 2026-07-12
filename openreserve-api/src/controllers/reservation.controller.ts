import type { Request, Response } from 'express';

import reservationService from '../services/reservation.service.js';
import type { ReservationFilters } from '../validators/filter.validator.js';

class ReservationController {
    async getAll(_req: Request, res: Response): Promise<void> {
        const filters = res.locals.query as ReservationFilters;
        const result = await reservationService.getAll(filters);

        res.status(200).json({
            success: true,
            message: 'Reservas obtenidas con éxito.',
            ...result,
        });
    }

    async getById(req: Request, res: Response): Promise<void> {
        const reservation = await reservationService.getById(req.params.id as string, req.user.id, req.user.role);

        res.status(200).json({
            success: true,
            message: 'Reserva obtenida con éxito.',
            data: reservation,
        });
    }

    async getMine(req: Request, res: Response): Promise<void> {
        const reservations = await reservationService.getMine(req.user.id);

        res.status(200).json({
            success: true,
            message: 'Reservas obtenidas con éxito.',
            data: reservations,
        });
    }

    async create(req: Request, res: Response): Promise<void> {
        const reservation = await reservationService.create({
            ...res.locals.body,
            userId: req.user.id
        });

        res.status(201).json({
            success: true,
            message: 'Reserva creada con éxito.',
            data: reservation,
        });
    }

    async cancel(req: Request, res: Response): Promise<void> {
        const reservation = await reservationService.cancel(req.params.id as string, req.user.id, req.user.role);

        res.status(200).json({
            success: true,
            message: 'Reserva cancelada con éxito.',
            data: reservation,
        });
    }

    async confirm(req: Request, res: Response): Promise<void> {
        const reservation = await reservationService.confirm(req.params.id as string);

        res.status(200).json({
            success: true,
            message: 'Reserva confirmada con éxito.',
            data: reservation,
        });
    }

    async update(req: Request, res: Response): Promise<void> {
        const reservation = await reservationService.update(req.params.id as string, req.user.id, req.user.role, req.body);

        res.status(200).json({
            success: true,
            message: 'Reserva actualizada con éxito.',
            data: reservation,
        });
    }
}

export default new ReservationController();