import { CookieOptions, RequestHandler, response } from 'express';
import { login, logout, refresh, register } from '../services/auth.js';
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

  res.cookie('accesToken', response.tokens.accessToken, {
    maxAge: ONE_HOUR,
    ...cookieOptions,
  });
  res.cookie('refreshToken', response.tokens.refreshToken, {
    maxAge: ONE_MONTH,
    ...cookieOptions,
  });

  return res.status(200).json(response);
};

export const refreshController: RequestHandler = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    throw new Error('invalid credentials');
  }

  const tokens = await refresh(refreshToken);

  res.cookie('accessToken', tokens.accessToken, {
    maxAge: ONE_HOUR,
    ...cookieOptions,
  });

  res.cookie('refreshToken', tokens.refreshToken, {
    maxAge: ONE_MONTH,
    ...cookieOptions,
  });

  return res.status(200).json(true);
};

export const logoutController: RequestHandler = async (req, res) => {
  const accessToken = req.cookies.accessToken;

  const result = await logout(accessToken);

  res.cookie('accessToken', null, {
    maxAge: 0,
  });

  res.cookie('refreshToken', null, {
    maxAge: 0,
  });

  return res.status(200).json(true);
};

export const getMeController: RequestHandler = (req, res) => {
  const user = req.user;

  return res.status(200).json(user);
};
