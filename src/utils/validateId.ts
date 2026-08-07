import { isValidObjectId } from 'mongoose';

export const validateId = (value: string) => {
  if (!isValidObjectId(value)) {
    throw new Error('invalid object id');
  }
  return value;
};
