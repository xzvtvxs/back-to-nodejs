import { Router } from 'express';
import carsRouter from './cars.js';
import booksRouter from './books.js';
import filmsRouter from './films.js';

const router = Router();
router.use(carsRouter);
router.use(booksRouter);
router.use(filmsRouter);

export default router;
