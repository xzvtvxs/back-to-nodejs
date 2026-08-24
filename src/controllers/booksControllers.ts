import { RequestHandler } from 'express';
import {
  createBook,
  deleteBook,
  getBook,
  getBooks,
  resetBook,
  updateBook,
} from '../services/booksService.js';
import { UserDocument } from '../database/models/user.js';

export const getBooksController: RequestHandler = async (req, res) => {
  const filters = req.query;
  const result = await getBooks(filters);

  return res.status(200).json(result);
};

export const getBookController: RequestHandler = async (req, res) => {
  const bookId = req.params.id;
  const result = await getBook(bookId);

  return res.status(200).json(result);
};

export const createBookController: RequestHandler = async (req, res) => {
  const user = req.user as UserDocument;

  const body = req.body;
  const result = await createBook(body);

  return res.status(201).json(result);
};

export const updateBookController: RequestHandler = async (req, res) => {
  const bookId = req.params.id;
  const body = req.body;

  const result = await updateBook(bookId, body);

  return res.status(201).json(result);
};

export const resetBookController: RequestHandler = async (req, res) => {
  const bookId = req.params.id;
  const body = req.body;

  const result = await resetBook(bookId, body);

  return res.status(201).json(result);
};

export const deleteBookController: RequestHandler = async (req, res) => {
  const bookId = req.params.id;

  const result = await deleteBook(bookId);

  return res.status(204).json(result);
};
