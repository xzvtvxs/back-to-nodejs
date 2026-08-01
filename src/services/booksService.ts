import { Book, BooksCollection } from '../database/models/books.js';

export const getBooks = async () => {
  const result = await BooksCollection.find();

  return result;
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
