import { RequestHandler } from 'express';
import {
  createNews,
  deleteNews,
  getNews,
  getNewsById,
  resetNews,
  updateNews,
} from '../services/newsService.js';

export const getNewsController: RequestHandler = async (req, res) => {
  const params = req.query;
  const result = await getNews();

  return res.status(200).json(result);
};

export const getNewsByIdController: RequestHandler = async (req, res) => {
  const newsId = req.params.id;
  const result = await getNewsById(newsId);

  return res.status(200).json(result);
};

export const createNewsController: RequestHandler = async (req, res) => {
  const body = req.body;
  const result = await createNews(body);

  return res.status(201).json(result);
};

export const updateNewsController: RequestHandler = async (req, res) => {
  const body = req.body;
  const newsId = req.params.id;
  const result = updateNews(newsId, body);

  return res.status(201).json(result);
};

export const resetNewsController: RequestHandler = async (req, res) => {
  const body = req.body;
  const newsId = req.params.id;
  const result = resetNews(newsId, body);

  return res.status(201).json(result);
};

export const deleteNewsController: RequestHandler = async (req, res) => {
  const newsId = req.params.id;
  const result = deleteNews(newsId);

  return res.status(204).json(result);
};
