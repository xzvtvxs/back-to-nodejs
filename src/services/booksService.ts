import { FilterQuery } from 'mongoose';
import { Book, BooksCollection } from '../database/models/books.js';
import { GetBooksParams } from '../types/books.js';
import { calculetePagination } from '../utils/calculatePaginationData.js';

export const getBooks = async (filters: GetBooksParams) => {
  const { page = 1, perPage = 10 } = filters;
  const skip = (page - 1) * perPage;
  const query: FilterQuery<Book> = {};
  if (filters.title) {
    query.title = filters.title;
  }
  if (filters.description) {
    query.description = {
      $regex: filters.description,
    };
  }
  if (filters.rating) {
    query.rating = filters.rating;
  }
  if (filters.minRating || filters.maxRating) {
    query.rating = {
      $gte: filters.minRating,
      $lte: filters.maxRating,
    };
  }
  if (filters.autor) {
    query.autor = filters.autor;
  }
  if (filters.ganre) {
    query.ganre = filters.ganre;
  }
  if (filters.isBestseller) {
    query.isBestseller = filters.isBestseller;
  }
  if (filters.isCurrenYear) {
    const currentDate = new Date();
    query.year = currentDate.getFullYear();
  }

  const [result, totalItems] = await Promise.all([
    BooksCollection.find(query).skip(skip).limit(perPage),
    BooksCollection.countDocuments(query),
  ]);

  // const dataQuery = BooksCollection.find(query);
  // const result = await dataQuery.skip(skip).limit(perPage);
  // const totalItems = await dataQuery.countDocuments();

  const pagination = calculetePagination(page, perPage, totalItems);

  return {
    ...pagination,
    books: result,
  };
};

export const getBook = async (id: string) => {
  const result = await BooksCollection.findById(id);

  return result;
};

export const createBook = async (body: Book) => {
  const result = await BooksCollection.create(body);

  return result;
};

export const updateBook = async (id: string, body: Book) => {
  const result = await BooksCollection.findByIdAndUpdate(id, body);

  return result;
};

export const resetBook = async (id: string, body: Book) => {
  const result = await BooksCollection.findByIdAndUpdate(id, body);

  return result;
};

export const deleteBook = async (id: string) => {
  const result = await BooksCollection.findByIdAndDelete(id);

  return result;
};
