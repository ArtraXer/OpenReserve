import type { Request, Response } from 'express';

import reservationService from '../services/reservation.service.js';

class ReservationController {
    async getAll(_req: Request, res: Response): Promise<void> {
        const reservations = await reservationService.getAllReservations();

        res.status(200).json({
            success: true,
            message: 'Reservas obtenidas con éxito.',
            data: reservations,
        });
    }

    async getById(req: Request, res: Response): Promise<void> {
        const reservation = await reservationService.getReservationById(req.params.id as string);

        res.status(200).json({
            success: true,
            message: 'Reserva obtenida con éxito.',
            data: reservation,
        });
    }

    async getMine(req: Request, res: Response): Promise<void> {
        const reservations = await reservationService.getMyReservations(req.user.id);

        res.status(200).json({
            success: true,
            message: 'Reservas obtenidas con éxito.',
            data: reservations,
        });
    }

    async create(req: Request, res: Response): Promise<void> {
        const reservation = await reservationService.createReservation(req.body);

        res.status(201).json({
            success: true,
            message: 'Reserva creada con éxito.',
            data: reservation,
        });
    }
}

export default new ReservationController();