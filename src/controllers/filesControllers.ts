import { RequestHandler } from 'express';
import { getUploadURLService } from '../services/filesService.js';

export const getUploadURL: RequestHandler = async (req, res) => {
  const body = req.body;

  const response = await getUploadURLService(body);

  return response;
};
