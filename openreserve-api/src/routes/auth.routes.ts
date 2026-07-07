import { Router } from 'express';
import { registerSchema } from '../validators/auth.validator.js';
import { validate } from '../middlewares/validation.middleware.js';

import authController from '../controllers/auth.controller.js';

const router = Router();

router.post('/register', validate(registerSchema), authController.register);

export default router;