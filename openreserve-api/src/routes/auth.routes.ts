import { Router } from 'express';
import { loginSchema, registerSchema } from '../validators/auth.validator.js';
import { validate } from '../middlewares/validation.middleware.js';

import authController from '../controllers/auth.controller.js';

const router = Router();

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);

export default router;