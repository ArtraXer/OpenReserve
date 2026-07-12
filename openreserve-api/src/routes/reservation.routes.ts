import { Router } from "express";
import { Role } from "@prisma/client";

import { authenticate, authorize } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validation.middleware.js";
import reservationController from "../controllers/reservation.controller.js";
import { createReservationSchema, reservationIdSchema, updateReservationSchema } from "../validators/reservation.validator.js";
import { reservationFiltersSchema } from "../validators/filter.validator.js";

const router = Router();

router.get('/', authenticate, authorize(Role.ADMIN), validate(reservationFiltersSchema, 'query'), reservationController.getAll);
router.get('/me', authenticate, reservationController.getMine);
router.get('/:id', authenticate, validate(reservationIdSchema, 'params'), reservationController.getById);
router.post('/', authenticate, validate(createReservationSchema), reservationController.create);
router.patch('/:id/cancel', authenticate, validate(reservationIdSchema, 'params'), reservationController.cancel);
router.patch('/:id/confirm', authenticate, authorize(Role.ADMIN), validate(reservationIdSchema, 'params'), reservationController.confirm);
router.patch('/:id', authenticate, validate(reservationIdSchema, 'params'), validate(updateReservationSchema, 'body'), reservationController.update);

export default router;