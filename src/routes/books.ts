import { Router } from 'express';
import {
  createBookController,
  deleteBookController,
  getBookController,
  getBooksController,
  resetBookController,
  updateBookController,
} from '../controllers/booksControllers.js';
import { celebrate } from 'celebrate';
import {
  bookIdParamSchema,
  createBookSchema,
  getBooksSchema,
  resetBookSchema,
  updateBookSchema,
} from '../validations/books.js';
import { authentification } from '../middlewares/authentification.js';

const router = Router();

router.get('/books', celebrate(getBooksSchema), getBooksController);

router.get('/books/:id', celebrate(bookIdParamSchema), getBookController);

router.post(
  '/books',
  celebrate(createBookSchema),
  authentification,
  createBookController,
);

router.patch('/books/:id', celebrate(updateBookSchema), updateBookController);

router.put('/books/:id', celebrate(resetBookSchema), resetBookController);

router.delete('/books/:id', celebrate(bookIdParamSchema), deleteBookController);

export default router;
