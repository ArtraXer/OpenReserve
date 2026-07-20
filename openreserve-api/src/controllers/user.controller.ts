import type { Request, Response } from 'express';

import userService from '../services/user.service.js';
import type { UserFilters } from '../validators/filter.validator.js';

class UserController {
    async getAll(req: Request, res: Response) {
        const filters = res.locals.query as UserFilters;
        const result = await userService.getAll(filters);

        res.status(200).json({
            success: true,
            message: 'Usuarios obtenidos con éxito.',
            ...result,
        });
    }
}

export default new UserController();