import { Router } from 'express';
import { Role } from '@prisma/client';

import userController from '../controllers/user.controller.js';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validation.middleware.js';
import { userFiltersSchema } from '../validators/filter.validator.js';

const router = Router();

router.get('/', authenticate, authorize(Role.ADMIN), validate(userFiltersSchema, 'query'), userController.getAll);
//router.get('/:id', authenticate, authorize(Role.ADMIN), validate(userIdSchema, 'params'), userController.getById);

export default router;