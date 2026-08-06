import { RequestHandler, response } from 'express';
import {
  createFilm,
  deleteFilm,
  getFilm,
  getFilms,
  resetFilm,
  updateFilm,
} from '../services/filmsServise.js';

export const getFilmsController: RequestHandler = async (req, res) => {
  const filters = req.query;
  const result = await getFilms(filters);

  return res.status(200).json(result);
};

export const getFilmController: RequestHandler = async (req, res) => {
  const filmId = req.params.id;
  const result = await getFilm(filmId);

  return res.status(200).json(result);
};

export const createFilmController: RequestHandler = async (req, res) => {
  const body = req.body;
  const result = await createFilm(body);

  return res.status(201).json(result);
};

export const updateFilmController: RequestHandler = async (req, res) => {
  const filmId = req.params.id;
  const body = req.body;
  const result = await updateFilm(filmId, body);

  return res.status(201).json(result);
};

export const resetFilmController: RequestHandler = async (req, res) => {
  const filmId = req.params.id;
  const body = req.body;
  const result = await resetFilm(filmId, body);

  return res.status(201).json(result);
};

export const deleteFilmController: RequestHandler = async (req, res) => {
  const filmId = req.params.id;
  const result = await deleteFilm(filmId);

  return res.status(204).json(response);
};
