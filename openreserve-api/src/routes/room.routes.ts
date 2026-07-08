import { Router } from 'express';

import { createRoomSchema } from '../validators/room.validator.js';
import { validate } from '../middlewares/validation.middleware.js';
import roomController from '../controllers/room.controller.js';


const router = Router();

router.get('/', roomController.getAll);
router.get('/:id', roomController.getById);
router.post('/', validate(createRoomSchema), roomController.create);


export default router;