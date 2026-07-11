import { Router } from 'express';
import { Role } from '@prisma/client';

import { createRoomSchema, updateRoomSchema, roomIdSchema } from '../validators/room.validator.js';
import { paginationSchema } from '../validators/pagination.validator.js';
import { validate } from '../middlewares/validation.middleware.js';
import roomController from '../controllers/room.controller.js';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', validate(paginationSchema, 'query'), roomController.getAll);
router.get('/:id', validate(roomIdSchema, 'params'), roomController.getById);
router.post('/', authenticate, authorize(Role.ADMIN), validate(createRoomSchema), roomController.create);
router.patch('/:id', authenticate, authorize(Role.ADMIN), validate(roomIdSchema, 'params'), validate(updateRoomSchema), roomController.update);
router.delete('/:id', authenticate, authorize(Role.ADMIN), validate(roomIdSchema, 'params'), roomController.delete);


export default router;