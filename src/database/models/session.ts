import { HydratedDocument, InferSchemaType, model, Schema } from 'mongoose';

const sessionSchema = new Schema({
  accessToken: {
    type: String,
    required: true,
  },
  refreshToken: {
    type: String,
    required: true,
  },
  userId: {
    type: Schema.ObjectId,
    required: true,
    ref: 'user',
  },
});

export type Session = InferSchemaType<typeof sessionSchema>;
export type SessionDocument = HydratedDocument<Session>;

export const SessionCollection = model<Session>('session', sessionSchema);
