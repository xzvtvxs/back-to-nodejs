import { Router } from 'express';
import {
  createFilmController,
  deleteFilmController,
  getFilmController,
  getFilmsController,
  resetFilmController,
  updateFilmController,
} from '../controllers/filmsController.js';
import { celebrate } from 'celebrate';
import {
  createFilmSchema,
  filmIdParamSchema,
  getFilmsSchema,
  resetFilmSchema,
  updateFilmSchema,
} from '../validations/films.js';

const router = Router();

router.get('/films', celebrate(getFilmsSchema), getFilmsController);

router.get('/films/:id', celebrate(filmIdParamSchema), getFilmController);

router.post('/films', celebrate(createFilmSchema), createFilmController);

router.patch('/films/:id', celebrate(updateFilmSchema), updateFilmController);

router.put('/films/:id', celebrate(resetFilmSchema), resetFilmController);

router.delete('/films/:id', celebrate(filmIdParamSchema), deleteFilmController);

export default router;
