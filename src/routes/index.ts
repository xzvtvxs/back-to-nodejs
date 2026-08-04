import { Router } from 'express';
import carsRouter from './cars.js';
import booksRouter from './books.js';

const router = Router();
router.use(carsRouter);
router.use(booksRouter);

export default router;
