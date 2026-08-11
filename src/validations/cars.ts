import { Joi, Segments } from 'celebrate';
import { validateId } from '../utils/validateId.js';

const currentYear = 2026;
const engineTypes = ['electric motor', 'internal combustion engine'];
const idSchema = Joi.string().custom(validateId).required().messages({
  'any.custom': 'invalid object id',
  'any.required': 'id is required',
});

const optionalCarFields = {
  model: Joi.string().messages({ 'string.base': 'model must be a string' }),
  year: Joi.number().min(0).max(currentYear).messages({
    'number.base': 'year must be a number',
    'number.min': 'year must be greater than or equal to 0',
    'number.max': `year must be less than or equal to ${currentYear}`,
  }),
  price: Joi.number().min(0).messages({
    'number.base': 'price must be a number',
    'number.min': 'price must be greater than or equal to 0',
  }),
  engineType: Joi.string().valid(...engineTypes).messages({
    'string.base': 'engineType must be a string',
    'any.only': 'engineType must be one of [electric motor, internal combustion engine]',
  }),
  isNewCar: Joi.boolean().default(true).messages({ 'boolean.base': 'isNewCar must be a boolean' }),
};

export const getCarsSchema = {
  [Segments.QUERY]: Joi.object().keys({
    ...optionalCarFields,
    minYear: optionalCarFields.year,
    maxYear: optionalCarFields.year,
    minPrice: optionalCarFields.price,
    page: Joi.number().messages({ 'number.base': 'page must be a number' }),
    perPage: Joi.number().messages({ 'number.base': 'perPage must be a number' }),
  }),
};

export const carIdParamsSchema = { [Segments.PARAMS]: Joi.object().keys({ id: idSchema }) };

export const createCarSchema = {
  [Segments.BODY]: Joi.object().keys({
    model: optionalCarFields.model.required().messages({ 'any.required': 'model is required' }),
    year: optionalCarFields.year.required().messages({ 'any.required': 'year is required' }),
    price: optionalCarFields.price.required().messages({ 'any.required': 'price is required' }),
    engineType: optionalCarFields.engineType.required().messages({ 'any.required': 'engineType is required' }),
    isNewCar: optionalCarFields.isNewCar,
  }),
};

export const updateCarSchema = {
  [Segments.BODY]: Joi.object().keys(optionalCarFields),
  [Segments.PARAMS]: Joi.object().keys({ id: idSchema }),
};

export const resetCarSchema = {
  [Segments.BODY]: createCarSchema[Segments.BODY],
  [Segments.PARAMS]: Joi.object().keys({ id: idSchema }),
};
