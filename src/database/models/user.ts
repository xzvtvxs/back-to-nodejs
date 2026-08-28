import { HydratedDocument, InferSchemaType, model, Schema } from 'mongoose';

const userSchema = new Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  login: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    require: true,
  },
  isConfirmed: {
    type: Boolean,
    default: false,
  },
  confirmedCode: {
    type: String,
  },
});

export type User = InferSchemaType<typeof userSchema>;
export type UserDocument = HydratedDocument<User>;

export const UserCollection = model<User>('user', userSchema);
