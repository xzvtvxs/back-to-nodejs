import { Router } from 'express';
import {
  createBookController,
  deleteBookController,
  getBookController,
  getBooksController,
  resetBookController,
  updateBookController,
} from '../controllers/booksControllers.js';

const router = Router();

router.get('/books', getBooksController);

router.get('/books/:id', getBookController);

router.post('/books', createBookController);

router.patch('/books/:id', updateBookController);

router.put('/books/:id', resetBookController);

router.delete('/books/:id', deleteBookController);

export default router;
