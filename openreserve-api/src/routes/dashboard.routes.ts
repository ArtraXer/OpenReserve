import { Router } from 'express';
import { Role } from '@prisma/client';

import dashboardController from '../controllers/dashboard.controller.js';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';


const router = Router();

router.get('/', authenticate, authorize(Role.ADMIN), dashboardController.getDashboard);

export default router;