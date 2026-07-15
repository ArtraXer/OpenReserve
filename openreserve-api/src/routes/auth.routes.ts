import { Router } from 'express';

import { loginSchema, registerSchema } from '../validators/auth.validator.js';
import { validate } from '../middlewares/validation.middleware.js';
import authController from '../controllers/auth.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);
router.post('/logout', authController.logout);
router.get('/me', authenticate, authController.me);

export default router;