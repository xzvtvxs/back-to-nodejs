import { Router } from 'express';
import {
  createCarController,
  deleteCarController,
  getCarController,
  getCarsController,
  resetCarController,
  updateCarController,
} from '../controllers/carsControllers.js';
import { celebrate } from 'celebrate';
import {
  carIdParamsSchema,
  createCarSchema,
  getCarsSchema,
  resetCarSchema,
  updateCarSchema,
} from '../validations/cars.js';

const router = Router();

router.get('/cars', celebrate(getCarsSchema), getCarsController);

router.get('/cars/:id', celebrate(carIdParamsSchema), getCarController);

router.post('/cars', celebrate(createCarSchema), createCarController);

router.patch('/cars/:id', celebrate(updateCarSchema), updateCarController);

router.put('/cars/:id', celebrate(resetCarSchema), resetCarController);

router.delete('/cars/:id', celebrate(carIdParamsSchema), deleteCarController);

export default router;
