import { Joi, Segments } from 'celebrate';
import { validateId } from '../utils/validateId.js';

export const getCarsSchema = {
  [Segments.QUERY]: Joi.object().keys({
    model: Joi.string().message('must be a string'),
    year: Joi.number().min(0).max(2026).messages({
      'number.base': 'must be a number',
      'number.min': 'year must be a greater then 0',
      'number.max': 'year must be a less then 2026',
    }),
    minYear: Joi.number().min(0).max(2026).messages({
      'number.base': 'must be a number',
      'number.min': 'year must be a greater then 0',
      'number.max': 'year must be a less then 2026',
    }),
    maxYear: Joi.number().min(0).max(2026).messages({
      'number.base': 'must be a number',
      'number.min': 'year must be a greater then 0',
      'number.max': 'year must be a less then 2026',
    }),
    price: Joi.number().min(0).messages({
      'number.base': 'must be a number',
      'number.min': 'price must be a greate then 0',
    }),
    minPrice: Joi.number().min(0).messages({
      'number.base': 'must be a number',
      'number.min': 'price must be a greate then 0',
    }),
    engineType: Joi.string()
      .valid('electric motor', 'internal combustion engine')
      .message('must be a one is electric motor , internal combustion engine'),
    isNewCar: Joi.boolean().message('must be a boolean'),
    page: Joi.number().message('mus be a number'),
    perPage: Joi.number().message('must be a number'),
  }),
};

export const carIdParamsSchema = {
  [Segments.PARAMS]: Joi.object().keys({
    id: Joi.string().custom(validateId).required().message('invalid id'),
  }),
};

export const createCarSchema = {
  [Segments.BODY]: Joi.object().keys({
    model: Joi.string().required().messages({
      'string.base': 'must be a string',
      'any.required': 'model is required',
    }),
    year: Joi.number().required().min(0).max(2026).messages({
      'number.base': 'year must be a number',
      'any.required': 'year is required',
      'number.min': 'year must be a greater then 0',
      'number.max': 'year must be a less then 2026',
    }),
    price: Joi.number().required().messages({
      'number.base': 'price must be a number',
      'any.requred': 'price is a required',
    }),
    engineType: Joi.string()
      .valid('electric motor', 'internal combustion engine')
      .required()
      .messages({
        'string.base': 'engine type must be a string',
        'any.required': 'engineType is required',
        'any.only':
          'engineType must be one of[electric motor, internal combustion engine]',
      }),
    isNewCar: Joi.boolean().default(true),
  }),
};

export const updateCarSchema = {
  [Segments.BODY]: Joi.object().keys({
    model: Joi.string().message('must be a string'),
    year: Joi.number().min(0).max(2026).messages({
      'number.base': 'year must be a number',
      'number.min': 'year must be a greater then 0',
      'number.max': 'year must be a less then 2026',
    }),
    price: Joi.number().message('price must be a number'),
    engineType: Joi.string()
      .valid('electric motor', 'internal combustion engine')
      .messages({
        'string.base': 'engine type must be a string',
        'any.only':
          'engineType must be one of[electric motor, internal combustion engine]',
      }),
    isNewCar: Joi.boolean().default(true),
  }),
  [Segments.PARAMS]: Joi.object().keys({
    id: Joi.string().custom(validateId).required().message('invalid id'),
  }),
};

export const resetCarSchema = {
  [Segments.BODY]: Joi.object().keys({
    model: Joi.string().required().messages({
      'string.base': 'must be a string',
      'any.required': 'model is required',
    }),
    year: Joi.number().required().min(0).max(2026).messages({
      'number.base': 'year must be a number',
      'any.required': 'year is required',
      'number.min': 'year must be a greater then 0',
      'number.max': 'year must be a less then 2026',
    }),
    price: Joi.number().required().messages({
      'number.base': 'price must be a number',
      'any.requred': 'price is a required',
    }),
    engineType: Joi.string()
      .valid('electric motor', 'internal combustion engine')
      .required()
      .messages({
        'string.base': 'engine type must be a string',
        'any.required': 'engineType is required',
        'any.only':
          'engineType must be one of[electric motor, internal combustion engine]',
      }),
    isNewCar: Joi.boolean().default(true),
  }),
  [Segments.PARAMS]: Joi.object().keys({
    id: Joi.string().custom(validateId).required().message('invalid id'),
  }),
};
