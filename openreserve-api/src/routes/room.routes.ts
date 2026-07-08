import { Router } from 'express';
import { Role } from '@prisma/client';

import { createRoomSchema, roomIdSchema } from '../validators/room.validator.js';
import { validate } from '../middlewares/validation.middleware.js';
import roomController from '../controllers/room.controller.js';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';


const router = Router();

router.get('/', roomController.getAll);
router.get('/:id', validate(roomIdSchema, 'params'), roomController.getById);
router.post('/', authenticate, authorize(Role.ADMIN), validate(createRoomSchema), roomController.create);


export default router;