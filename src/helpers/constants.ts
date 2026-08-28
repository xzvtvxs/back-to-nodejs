import { env } from '../utils/env.js';

export const ONE_HOUR = 60 * 60 * 1000;
export const ONE_DAY = ONE_HOUR * 24;
export const ONE_WEEK = ONE_DAY * 7;
export const ONE_MONTH = ONE_DAY * 31;

export const ACCESS_TOKEN_SECRET = env('JWT_ACCESS_SECRET');
export const ACCESS_TOKEN_EXPIRES_IN = env('ACCESS_TOKEN_EXPIRES_IN', '1d');

export const MONGODB_USER = env('MONGODB_USER');
export const MONGODB_PASSWORD = env('MONGODB_PASSWORD');
export const MONGODB_URL = env('MONGODB_URL');
export const MONGODB_DB = env('MONGODB_DB');
export const BUCKET_NAME = env('FILES_BUCKET_NAME');
export const AWS_REGION = 'us-east-1';
export const FROM_EMAIL = env('SES_FROM_EMAIL');
