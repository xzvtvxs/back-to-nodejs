import { User, UserCollection } from '../database/models/user.js';
import bcrypt from 'bcryptjs';
import { LoginBody } from '../types/login.js';
import crypto from 'crypto';
import { Schema, Types } from 'mongoose';
import { SessionCollection } from '../database/models/session.js';

const createToken = () => {
  return crypto.randomBytes(64).toString('hex');
};

const createSession = async (userId: Types.ObjectId) => {
  const accesToken = createToken();

  const refreshToken = createToken();

  const body = {
    accesToken: accesToken,
    refreshToken: refreshToken,
    userId: userId,
  };

  const result = await SessionCollection.create(body);

  return {
    accesToken,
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
