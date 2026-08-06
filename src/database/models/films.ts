import { HydratedDocument, InferSchemaType, model, Schema } from 'mongoose';

const filmSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    director: {
      type: String,
      required: true,
    },
    descriptions: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    ganre: {
      type: String,
      required: true,
      enum: ['horror', 'adventure', 'dramma', 'crime'],
    },
    isBestSeller: {
      type: Boolean,
      default: false,
    },
  },
  {
    versionKey: false,
    timestamps: true,
  },
);

export type Film = InferSchemaType<typeof filmSchema>;
export type FilmDocument = HydratedDocument<Film>;

export const FilmsCollection = model<Film>('films', filmSchema);
