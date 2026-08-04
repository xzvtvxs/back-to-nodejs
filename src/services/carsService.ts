import { FilterQuery } from 'mongoose';
import { Car, CarsCollection } from '../database/models/cars.js';
import { GetCarsParams } from '../types/cars.js';
import { calculetePagination } from '../utils/calculatePaginationData.js';

export const getCars = async (filters: GetCarsParams) => {
  const { page = 1, perPage = 5 } = filters;
  const skip = (page - 1) * perPage;
  const query: FilterQuery<Car> = {};
  if (filters.model) {
    query.model = filters.model;
  }
  if (filters.year) {
    query.year = filters.year;
  }
  if (filters.minYear || filters.maxYear) {
    query.year = {
      $gte: filters.minYear,
      $lte: filters.maxYear,
    };
  }
  if (filters.price) {
    query.price = filters.price;
  }
  if (filters.minPrice || filters.maxPrice) {
    query.price = {
      $gte: filters.minPrice,
      $lte: filters.maxPrice,
    };
  }
  if (filters.engineType) {
    query.engineType = filters.engineType;
  }
  if (filters.isNewCar) {
    query.isNewCar = filters.isNewCar;
  }

  const [result, totalItems] = await Promise.all([
    CarsCollection.find(query).skip(skip).limit(perPage),
    CarsCollection.countDocuments(query),
  ]);
  // const dataQuery = CarsCollection.find(query);

  // const result = await dataQuery.skip(skip).limit(perPage);

  // const totalItems = await dataQuery.countDocuments();
  const pagination = calculetePagination(page, perPage, totalItems);

  return {
    ...pagination,
    cars: result,
  };
};

export const getCar = async (id: string) => {
  const result = CarsCollection.findById(id);

  return result;
};

export const createCar = async (body: Car) => {
  const result = CarsCollection.create(body);

  return result;
};

export const updateCar = async (id: string, body: Car) => {
  const result = CarsCollection.findByIdAndUpdate(id, body);

  return result;
};

export const resetCar = async (id: string, body: Car) => {
  const result = CarsCollection.findByIdAndUpdate(id, body);

  return result;
};

export const deleteCar = async (id: string) => {
  const result = CarsCollection.findByIdAndDelete(id);

  return result;
};
