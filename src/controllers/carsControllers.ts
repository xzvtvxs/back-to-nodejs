import { RequestHandler } from 'express';
import {
  createCar,
  deleteCar,
  getCar,
  getCars,
  resetCar,
  updateCar,
} from '../services/carsService.js';

export const getCarsController: RequestHandler = async (req, res) => {
  const filters = req.query;
  const result = await getCars(filters);

  return res.status(200).json(result);
};

export const getCarController: RequestHandler = async (req, res) => {
  const carId = req.params.id;
  const result = await getCar(carId);

  return res.status(200).json(result);
};

export const createCarController: RequestHandler = async (req, res) => {
  const body = req.body;
  const result = await createCar(body);

  return res.status(201).json(result);
};

export const updateCarController: RequestHandler = async (req, res) => {
  const carId = req.params.id;
  const body = req.body;

  const result = await updateCar(carId, body);

  return res.status(201).json(result);
};

export const resetCarController: RequestHandler = async (req, res) => {
  const carId = req.params.id;
  const body = req.body;

  const result = await resetCar(carId, body);

  return res.status(201).json(result);
};

export const deleteCarController: RequestHandler = async (req, res) => {
  const carId = req.params.id;

  const result = await deleteCar(carId);

  return res.status(204).json(result);
};
