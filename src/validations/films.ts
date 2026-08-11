import { Joi, Segments } from 'celebrate';
import { validateId } from '../utils/validateId.js';

const filmGenres = ['horror', 'adventure', 'dramma', 'crime'];
const idSchema = Joi.string().custom(validateId).required().messages({
  'any.custom': 'invalid object id',
  'any.required': 'id is required',
});

const optionalFilmFields = {
  title: Joi.string().messages({ 'string.base': 'title must be a string' }),
  director: Joi.string().messages({ 'string.base': 'director must be a string' }),
  descriptions: Joi.string().messages({ 'string.base': 'descriptions must be a string' }),
  year: Joi.number().messages({ 'number.base': 'year must be a number' }),
  ganre: Joi.string().valid(...filmGenres).messages({
    'string.base': 'ganre must be a string',
    'any.only': 'ganre must be one of [horror, adventure, dramma, crime]',
  }),
  isBestSeller: Joi.boolean().default(false).messages({
    'boolean.base': 'isBestSeller must be a boolean',
  }),
};

export const getFilmsSchema = {
  [Segments.QUERY]: Joi.object().keys({
    ...optionalFilmFields,
    isCurrentYear: Joi.boolean().messages({ 'boolean.base': 'isCurrentYear must be a boolean' }),
    page: Joi.number().messages({ 'number.base': 'page must be a number' }),
    perPage: Joi.number().messages({ 'number.base': 'perPage must be a number' }),
  }),
};

export const filmIdParamSchema = { [Segments.PARAMS]: Joi.object().keys({ id: idSchema }) };

export const createFilmSchema = {
  [Segments.BODY]: Joi.object().keys({
    title: optionalFilmFields.title.required().messages({ 'any.required': 'title is required' }),
    director: optionalFilmFields.director.required().messages({ 'any.required': 'director is required' }),
    descriptions: optionalFilmFields.descriptions.required().messages({ 'any.required': 'descriptions is required' }),
    year: optionalFilmFields.year.required().messages({ 'any.required': 'year is required' }),
    ganre: optionalFilmFields.ganre.required().messages({ 'any.required': 'ganre is required' }),
    isBestSeller: optionalFilmFields.isBestSeller,
  }),
};

export const updateFilmSchema = {
  [Segments.BODY]: Joi.object().keys(optionalFilmFields),
  [Segments.PARAMS]: Joi.object().keys({ id: idSchema }),
};

export const resetFilmSchema = {
  [Segments.BODY]: createFilmSchema[Segments.BODY],
  [Segments.PARAMS]: Joi.object().keys({ id: idSchema }),
};
