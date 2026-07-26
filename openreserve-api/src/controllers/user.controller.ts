import type { Request, Response } from 'express';

import userService from '../services/user.service.js';
import type { UserFilters } from '../validators/filter.validator.js';
import type { UpdateRoleBody, UpdateStatusBody } from '../validators/user.validator.js';
import type { SafeUser } from '../types/user.types.js';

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

    async updateRole(req: Request, res: Response) {
        const { role } = req.body as UpdateRoleBody;
        const authUser = req.user as SafeUser;
        const id = req.params.id as string;

        const user = await userService.updateRole({ authenticatedUserId: authUser.id, userId: id, role });

        res.status(200).json({
            success: true,
            message: 'Rol actualizado con éxito.',
            data: user,
        });
    }

    async updateStatus(req: Request, res: Response) {
        const { status } = req.body as UpdateStatusBody;
        const authUser = req.user as SafeUser;
        const id = req.params.id as string;

        const user = await userService.updateStatus({ authenticatedUserId: authUser.id, userId: id, status });

        res.status(200).json({
            success: true,
            message: 'Estado actualizado con éxito.',
            data: user,
        });
    }
}

export default new UserController();