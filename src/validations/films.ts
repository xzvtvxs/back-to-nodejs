import { Joi, Segments } from 'celebrate';
import { validateId } from '../utils/validateId.js';

export const getFilmsSchema = {
  [Segments.QUERY]: Joi.object().keys({
    title: Joi.string().message('title must be a string'),
    director: Joi.string().message('director must be astring'),
    descriptions: Joi.string().message('descriptions must be a string'),
    year: Joi.number().message('year mus be a number'),
    isCurrentYear: Joi.boolean().message('must be a boolean'),
    ganre: Joi.string()
      .valid('horror', 'adventure', 'dramma', 'crime')
      .message('must be a one is horror, adventure, dramma'),
    isBestSeller: Joi.boolean().message('must be a boolean'),
    page: Joi.number().message('must be a number'),
    perPage: Joi.number().message('must be a number'),
  }),
};
export const filmIdParamSchema = {
  [Segments.PARAMS]: Joi.object().keys({
    id: Joi.string().custom(validateId).required().message('invalid id'),
  }),
};

export const createFilmSchema = {
  [Segments.BODY]: Joi.object().keys({
    title: Joi.string().required().messages({
      'string.base': 'title must be a string',
      'any.required': 'title is required',
    }),
    director: Joi.string().required().messages({
      'string.base': 'derector must be a string',
      'any.requred': 'director is required',
    }),
    descriptions: Joi.string().required().messages({
      'string.base': 'descriptions must be a string',
      'any.requred': 'descriptions is required',
    }),
    year: Joi.number().required().messages({
      'number.base': 'year must be a number',
      'any.required': 'year is required',
    }),
    ganre: Joi.string()
      .valid('horror', 'adventure', 'dramma', 'crime')
      .required()
      .messages({
        'string.base': 'ganre must be a string',
        'any.required': 'ganre is required',
        'any.only': 'ganre must be one of [horror, adventure, dramma, crime]',
      }),
    isBestSeller: Joi.boolean().default(false),
  }),
};

export const updateFilmSchema = {
  [Segments.BODY]: Joi.object().keys({
    title: Joi.string().message('title must be a string'),
    director: Joi.string().message('derector must be a string'),
    descriptions: Joi.string().message('descriptions must be a string'),
    year: Joi.number().message('year must be a number'),
    ganre: Joi.string()
      .valid('horror', 'adventure', 'dramma', 'crime')
      .messages({
        'string.base': 'ganre must be a string',
        'any.only': 'ganre must be one of [horror, adventure, dramma, crime]',
      }),
    isBestSeller: Joi.boolean().default(false),
  }),
  [Segments.PARAMS]: Joi.object().keys({
    id: Joi.string().custom(validateId).required().message('invalid id'),
  }),
};

export const resetFilmSchema = {
  [Segments.BODY]: Joi.object().keys({
    title: Joi.string().required().messages({
      'string.base': 'title must be a string',
      'any.required': 'title is required',
    }),
    director: Joi.string().required().messages({
      'string.base': 'derector must be a string',
      'any.requred': 'director is required',
    }),
    descriptions: Joi.string().required().messages({
      'string.base': 'descriptions must be a string',
      'any.requred': 'descriptions is required',
    }),
    year: Joi.number().required().messages({
      'number.base': 'year must be a number',
      'any.required': 'year is required',
    }),
    ganre: Joi.string()
      .valid('horror', 'adventure', 'dramma', 'crime')
      .required()
      .messages({
        'string.base': 'ganre must be a string',
        'any.required': 'ganre is required',
        'any.only': 'ganre must be one of [horror, adventure, dramma, crime]',
      }),
    isBestSeller: Joi.boolean().default(false),
  }),
  [Segments.PARAMS]: Joi.object().keys({
    id: Joi.string().custom(validateId).required().message('invalid id'),
  }),
};
