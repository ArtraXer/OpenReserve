import type { Request, Response } from 'express';

import roomService from '../services/room.service.js';

class RoomController {
  async getAll(req: Request, res: Response): Promise<void> {
    const rooms = await roomService.getAll();

    res.status(200).json({
      success: true,
      message: 'Salas obtenidas con éxito.',
      data: rooms,
    });

    return;
  }

  async getById(req: Request, res: Response): Promise<void> {
    const room = await roomService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Sala obtenida con éxito.',
      data: room,
    });
  }

  async create(req: Request, res: Response): Promise<void> {
    const user = await roomService.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Sala creada con éxito.',
      data: user,
    });
  }
}

export default new RoomController();