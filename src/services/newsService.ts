import { News, NewsCollection } from '../database/models/news.js';

export const getNews = async () => {
  const result = await NewsCollection.find();

  return result;
};

export const getNewsById = async (id: string) => {
  const result = await NewsCollection.findById(id);

  return result;
};

export const createNews = async (body: News) => {
  const result = NewsCollection.create(body);

  return result;
};

export const updateNews = async (id: string, body: News) => {
  const result = await NewsCollection.findByIdAndUpdate(id, body);
};

export const resetNews = async (id: string, body: News) => {
  const result = await NewsCollection.findByIdAndUpdate(id, body);

  return result;
};

export const deleteNews = async (id: string) => {
  const result = await NewsCollection.findByIdAndDelete(id);

  return result;
};
