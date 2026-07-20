import { Router } from 'express';
import { Role } from '@prisma/client';

import userController from '../controllers/user.controller.js';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validation.middleware.js';
import { userFiltersSchema } from '../validators/filter.validator.js';
import { updateRoleSchema, updateStatusSchema } from '../validators/user.validator.js';

const router = Router();

router.get('/', authenticate, authorize(Role.ADMIN), validate(userFiltersSchema, 'query'), userController.getAll);
//router.get('/:id', authenticate, authorize(Role.ADMIN), validate(userIdSchema, 'params'), userController.getById);
router.patch('/:id/role', authenticate, authorize(Role.ADMIN), validate(updateRoleSchema, 'body'), userController.updateRole);
router.patch('/:id/status', authenticate, authorize(Role.ADMIN), validate(updateStatusSchema, 'body'), userController.updateStatus);

export default router;