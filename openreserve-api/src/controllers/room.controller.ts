import type { Request, Response } from 'express';

import roomService from '../services/room.service.js';
import { paginationSchema } from '../validators/pagination.validator.js';

class RoomController {
  async getAll(req: Request, res: Response): Promise<void> {
    const pagination = paginationSchema.parse(req.query);
    const result = await roomService.getAll(pagination);

    res.status(200).json({
      success: true,
      message: 'Salas obtenidas con éxito.',
      ...result,
    });
  }

  async getById(req: Request, res: Response): Promise<void> {
    const room = await roomService.getById(req.params.id as string);

    res.status(200).json({
      success: true,
      message: 'Sala obtenida con éxito.',
      data: room,
    });
  }

  async create(req: Request, res: Response): Promise<void> {
    const room = await roomService.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Sala creada con éxito.',
      data: room,
    });
  }

  async update(req: Request, res: Response): Promise<void> {
    const room = await roomService.update(req.params.id as string, req.body);

    res.status(200).json({
      success: true,
      message: 'Sala actualizada con éxito.',
      data: room,
    });
  }

  async delete(req: Request, res: Response): Promise<void> {
    const room = await roomService.delete(req.params.id as string);

    res.status(200).json({
      success: true,
      message: 'Sala eliminada con éxito.',
      data: room,
    });
  }
}

export default new RoomController();