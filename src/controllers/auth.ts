import { CookieOptions, RequestHandler } from 'express';
import { login, register } from '../services/auth.js';
import { ONE_HOUR, ONE_MONTH } from '../helpers/constants.js';

const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: 'strict',
};

export const registerController: RequestHandler = async (req, res) => {
  const body = req.body;

  const response = await register(body);

  return res.status(201).json(response);
};

export const loginController: RequestHandler = async (req, res) => {
  const body = req.body;

  const response = await login(body);

  res.cookie('accesToken', response.tokens.accesToken, {
    maxAge: ONE_HOUR,
    ...cookieOptions,
  });
  res.cookie('refreshToken', response.tokens.refreshToken, {
    maxAge: ONE_MONTH,
    ...cookieOptions,
  });

  return res.status(200).json(response);
};
