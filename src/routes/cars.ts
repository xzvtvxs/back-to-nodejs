import { Router } from 'express';
import {
  createCarController,
  deleteCarController,
  getCarController,
  getCarsController,
  resetCarController,
  updateCarController,
} from '../controllers/carsControllers.js';

const router = Router();

router.get('/cars', getCarsController);

router.get('/cars/:id', getCarController);

router.post('/cars', createCarController);

router.patch('/cars/:id', updateCarController);

router.put('/cars/:id', resetCarController);

router.delete('/cars/:id', deleteCarController);

export default router;
