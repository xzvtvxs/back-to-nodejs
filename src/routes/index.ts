import { Router } from 'express';
import booksRouter from './books.js';
import auth from './auth.js';

const router = Router();

router.use(booksRouter);
router.use(auth);
export default router;
