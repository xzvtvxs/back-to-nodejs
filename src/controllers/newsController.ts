import { RequestHandler } from 'express';

export const getNewsController: RequestHandler = async (req, res) => {
  const params = req.query;
};

export const getNewsByIdController: RequestHandler = async (req, res) => {
  const newsId = req.params.id;
};

export const updateNewsController: RequestHandler = async (req, res) => {
  const body = req.body;
  const newsId = req.params.id;
};

export const resetNewsController: RequestHandler = async (req, res) => {
  const body = req.body;
  const newsId = req.params.id;
};

export const createNewsController: RequestHandler = async (req, res) => {
  const body = req.body;
};

export const deleteNewsController: RequestHandler = async (req, res) => {
  const newsId = req.params.id;
};
