import { Router } from 'express';
import {
  createFilmController,
  deleteFilmController,
  getFilmController,
  getFilmsController,
  resetFilmController,
  updateFilmController,
} from '../controllers/filmsController.js';

const router = Router();

router.get('/films', getFilmsController);

router.get('/films/:id', getFilmController);

router.post('/films', createFilmController);

router.patch('/films/:id', updateFilmController);

router.put('/films/:id', resetFilmController);

router.delete('/films/:id', deleteFilmController);

export default router;
