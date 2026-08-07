import { Joi, Segments } from 'celebrate';
import { validateId } from '../utils/validateId.js';

export const getBooksSchema = {
  [Segments.QUERY]: Joi.object().keys({
    title: Joi.string().message('must be a string'),
    description: Joi.string().message('must be a string'),
    rating: Joi.number().min(0).max(5).messages({
      'number.base': 'must be a number',
      'number.min': 'rating must be a greater then 0',
      'number.max': 'rating must be a less then 5',
    }),
    minRating: Joi.number().min(0).max(5).messages({
      'number.base': 'must be a number',
      'number.min': 'rating must be a greater then 0',
      'number.max': 'rating must be a less then 5',
    }),
    maxRating: Joi.number().min(0).max(5).messages({
      'number.base': 'must be a number',
      'number.min': 'rating must be a greater then 0',
      'number.max': 'rating must be a less then 5',
    }),
    autor: Joi.string().message('must be a string'),
    ganre: Joi.string()
      .valid('horror', 'adventure', 'fantasy')
      .message('must de a one is horror , adventure , fantasy'),
    isBestseller: Joi.boolean().message('must be a boolean'),
    isCurrenYear: Joi.boolean().message('must be a boolean'),
    page: Joi.number().message('must be a number'),
    perPage: Joi.number().message('must be a number'),
  }),
};

export const bookIdParamSchema = {
  [Segments.PARAMS]: Joi.object().keys({
    id: Joi.string().custom(validateId).required().message('invalid id'),
  }),
};

export const createBookSchema = {
  [Segments.BODY]: Joi.object().keys({
    title: Joi.string().required().messages({
      'string.base': 'must be a string',
      'any.required': 'title is required',
    }),
    description: Joi.string().messages({
      'string.base': ' must be a string',
    }),
    rating: Joi.number().min(0).max(5).required().messages({
      'number.base': 'must be a number',
      'any.required': 'raiting is required',
      'number.min': 'rating must be a greater then 0',
      'numder.max': 'rating must be a less then 5',
    }),
    autor: Joi.string().required().messages({
      'string.base': 'autor must be a string',
      'any.required': 'autor is required',
    }),
    ganre: Joi.string()
      .valid('horror', 'adventure', 'fantasy')
      .required()
      .messages({
        'string.base': 'ganre must be a string',
        'any.only': 'ganre must be one of [horror, adventure, fantasy]',
        'any.required': 'ganre is required',
      }),
    isBestseller: Joi.boolean().default(false),
  }),
};

export const updateBookSchema = {
  [Segments.BODY]: Joi.object().keys({
    title: Joi.string().message('must be a string'),
    description: Joi.string().messages({
      'string.base': ' must be a string',
    }),
    rating: Joi.number().min(0).max(5).messages({
      'number.base': 'must be a number',
      'number.min': 'rating must be a greater then 0',
      'numder.max': 'rating must be a less then 5',
    }),
    autor: Joi.string().message('autor must be a string'),
    ganre: Joi.string().valid('horror', 'adventure', 'fantasy').messages({
      'string.base': 'ganre must be a string',
      'any.only': 'ganre must be one of [horror, adventure, fantasy]',
    }),
    isBestseller: Joi.boolean().default(false),
  }),
  [Segments.PARAMS]: Joi.object().keys({
    id: Joi.string().custom(validateId).required().message('invalid id'),
  }),
};

export const resetBookSchema = {
  [Segments.BODY]: Joi.object().keys({
    title: Joi.string().required().messages({
      'string.base': 'must be a string',
      'any.required': 'title is required',
    }),
    description: Joi.string().messages({
      'string.base': ' must be a string',
    }),
    rating: Joi.number().min(0).max(5).required().messages({
      'number.base': 'must be a number',
      'any.required': 'raiting is required',
      'number.min': 'rating must be a greater then 0',
      'numder.max': 'rating must be a less then 5',
    }),
    autor: Joi.string().required().messages({
      'string.base': 'autor must be a string',
      'any.required': 'autor is required',
    }),
    ganre: Joi.string()
      .valid('horror', 'adventure', 'fantasy')
      .required()
      .messages({
        'string.base': 'ganre must be a string',
        'any.only': 'ganre must be one of [horror, adventure, fantasy]',
        'any.required': 'ganre is required',
      }),
    isBestseller: Joi.boolean().default(false),
  }),
  [Segments.PARAMS]: Joi.object().keys({
    id: Joi.string().custom(validateId).required().message('invalid id'),
  }),
};
