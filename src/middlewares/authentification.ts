import { RequestHandler } from 'express';
import { SessionCollection } from '../database/models/session.js';
import { UserCollection } from '../database/models/user.js';

export const authentification: RequestHandler = async (req, res, next) => {
  const coockies = req.cookies;

  const accessToken = coockies.accessToken;

  if (!accessToken) {
    throw new Error('invalid credentials');
  }

  const session = await SessionCollection.findOne({
    accessToken,
  });

  if (!session) {
    throw new Error('invalid credentials');
  }

  const userId = session.userId;

  const user = await UserCollection.findById(userId);

  if (!user) {
    throw new Error('invalid credentials');
  }

  req.user = user;

  next();
};
