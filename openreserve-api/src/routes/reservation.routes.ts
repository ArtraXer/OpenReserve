import { Router } from "express";
import { Role } from "@prisma/client";

import { authenticate, authorize } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validation.middleware.js";
import reservationController from "../controllers/reservation.controller.js";
import { createReservationSchema, reservationIdSchema } from "../validators/reservation.validator.js";

const router = Router();

router.get('/', authenticate, authorize(Role.ADMIN), reservationController.getAll);

router.get('/me', authenticate, reservationController.getMine);

router.get('/:id', authenticate, validate(reservationIdSchema, 'params'), reservationController.getById);

router.post('/', authenticate, validate(createReservationSchema), reservationController.create);

export default router;