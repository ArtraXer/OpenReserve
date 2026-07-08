import { Router } from 'express';

import { createRoomSchema, roomIdSchema } from '../validators/room.validator.js';
import { validate } from '../middlewares/validation.middleware.js';
import roomController from '../controllers/room.controller.js';


const router = Router();

router.get('/', roomController.getAll);
router.get('/:id', validate(roomIdSchema, 'params'), roomController.getById);
router.post('/', validate(createRoomSchema), roomController.create);


export default router;