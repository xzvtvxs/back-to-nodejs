import { FilterQuery } from 'mongoose';
import { Film, FilmsCollection } from '../database/models/films.js';
import { GetFilmsParams } from '../types/films.js';
import { calculetePagination } from '../utils/calculatePaginationData.js';

export const getFilms = async (filters: GetFilmsParams) => {
  const { page = 1, perPage = 5 } = filters;
  const skip = (page - 1) * perPage;
  const query: FilterQuery<Film> = {};
  if (filters.title) {
    query.title = filters.title;
  }
  if (filters.director) {
    query.director = filters.director;
  }
  if (filters.descriptions) {
    query.descriptions = {
      $regex: filters.descriptions,
    };
  }
  if (filters.isCurrentYear) {
    const currentYear = new Date();
    query.year = currentYear.getFullYear();
  }
  if (filters.year) {
    query.year = filters.year;
  }
  if (filters.ganre) {
    query.ganre = filters.ganre;
  }
  if (filters.isBestSeller) {
    query.isBestSeller = filters.isBestSeller;
  }

  const [result, totalItems] = await Promise.all([
    FilmsCollection.find(query).skip(skip).limit(perPage),
    FilmsCollection.countDocuments(query),
  ]);

  const pagination = calculetePagination(page, perPage, totalItems);

  return {
    ...pagination,
    films: result,
  };
};

export const getFilm = async (id: string) => {
  const result = await FilmsCollection.findById(id);

  return result;
};

export const createFilm = async (body: Film) => {
  const result = await FilmsCollection.create(body);

  return result;
};

export const updateFilm = async (id: string, body: Film) => {
  const result = await FilmsCollection.findByIdAndUpdate(id, body);

  return result;
};

export const resetFilm = async (id: string, body: Film) => {
  const result = await FilmsCollection.findByIdAndUpdate(id, body);

  return result;
};

export const deleteFilm = async (id: string) => {
  const result = await FilmsCollection.findByIdAndDelete(id);

  return result;
};
