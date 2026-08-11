import { Joi, Segments } from 'celebrate';
import { validateId } from '../utils/validateId.js';

const bookGenres = ['horror', 'adventure', 'fantasy'];
const idSchema = Joi.string().custom(validateId).required().messages({
  'any.custom': 'invalid object id',
  'any.required': 'id is required',
});

const optionalBookFields = {
  title: Joi.string().messages({ 'string.base': 'title must be a string' }),
  description: Joi.string().messages({ 'string.base': 'description must be a string' }),
  rating: Joi.number().min(0).max(5).messages({
    'number.base': 'rating must be a number',
    'number.min': 'rating must be greater than or equal to 0',
    'number.max': 'rating must be less than or equal to 5',
  }),
  autor: Joi.string().messages({ 'string.base': 'autor must be a string' }),
  ganre: Joi.string().valid(...bookGenres).messages({
    'string.base': 'ganre must be a string',
    'any.only': 'ganre must be one of [horror, adventure, fantasy]',
  }),
  isBestseller: Joi.boolean().default(false).messages({
    'boolean.base': 'isBestseller must be a boolean',
  }),
};

export const getBooksSchema = {
  [Segments.QUERY]: Joi.object().keys({
    ...optionalBookFields,
    minRating: Joi.number().min(0).max(5).messages({
      'number.base': 'minRating must be a number',
      'number.min': 'minRating must be greater than or equal to 0',
      'number.max': 'minRating must be less than or equal to 5',
    }),
    maxRating: Joi.number().min(0).max(5).messages({
      'number.base': 'maxRating must be a number',
      'number.min': 'maxRating must be greater than or equal to 0',
      'number.max': 'maxRating must be less than or equal to 5',
    }),
    isCurrenYear: Joi.boolean().messages({ 'boolean.base': 'isCurrenYear must be a boolean' }),
    page: Joi.number().messages({ 'number.base': 'page must be a number' }),
    perPage: Joi.number().messages({ 'number.base': 'perPage must be a number' }),
  }),
};

export const bookIdParamSchema = { [Segments.PARAMS]: Joi.object().keys({ id: idSchema }) };

export const createBookSchema = {
  [Segments.BODY]: Joi.object().keys({
    title: optionalBookFields.title.required().messages({ 'any.required': 'title is required' }),
    description: optionalBookFields.description,
    rating: optionalBookFields.rating.required().messages({ 'any.required': 'rating is required' }),
    autor: optionalBookFields.autor.required().messages({ 'any.required': 'autor is required' }),
    ganre: optionalBookFields.ganre.required().messages({ 'any.required': 'ganre is required' }),
    isBestseller: optionalBookFields.isBestseller,
  }),
};

export const updateBookSchema = {
  [Segments.BODY]: Joi.object().keys(optionalBookFields),
  [Segments.PARAMS]: Joi.object().keys({ id: idSchema }),
};

export const resetBookSchema = {
  [Segments.BODY]: createBookSchema[Segments.BODY],
  [Segments.PARAMS]: Joi.object().keys({ id: idSchema }),
};
