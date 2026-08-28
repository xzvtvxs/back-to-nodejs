import { User, UserCollection } from '../database/models/user.js';
import bcrypt from 'bcryptjs';
import { LoginBody } from '../types/login.js';
import crypto from 'crypto';
import { Schema, Types } from 'mongoose';
import { SessionCollection } from '../database/models/session.js';
import { sendEmail } from './emailService.js';

const createToken = () => {
  return crypto.randomBytes(64).toString('hex');
};

const createSession = async (userId: Types.ObjectId) => {
  const accessToken = createToken();

  const refreshToken = createToken();

  const body = {
    accessToken: accessToken,
    refreshToken: refreshToken,
    userId: userId,
  };

  const result = await SessionCollection.create(body);

  return {
    accessToken,
    refreshToken,
  };
};

export const register = async (body: User) => {
  const oldUser = await UserCollection.findOne({
    login: body.login,
  });

  if (oldUser) {
    throw new Error('login has olredy use');
  }
  body.password = await bcrypt.hash(body.password as string, 4);

  const result = await UserCollection.create(body);

  const code = crypto.randomBytes(64).toString('hex').slice(0, 6);

  await sendEmail(body.login, 'подтверждение почты', code);

  return result;
};

export const login = async (body: LoginBody) => {
  const user = await UserCollection.findOne({
    login: body.login,
  });

  if (!user) {
    throw new Error('user not found');
  }

  const isPasswordValid = await bcrypt.compare(
    body.password as string,
    user.password as string,
  );

  if (!isPasswordValid) {
    throw new Error('passwor is invalid');
  }
  const tokens = await createSession(user._id);

  return {
    tokens,
    user,
  };
};

export const refresh = async (refreshToken: string) => {
  const session = await SessionCollection.findOne({
    refreshToken,
  });

  if (!session) {
    throw new Error('invalid credentials');
  }

  const userId = session.userId;

  const tokens = await createSession(userId);

  await session.deleteOne();

  return tokens;
};

export const logout = async (accessToken: string) => {
  const session = await SessionCollection.findOne({
    accessToken,
  });

  if (!session) {
    throw new Error('invalid credentials');
  }

  await session.deleteOne();
};
