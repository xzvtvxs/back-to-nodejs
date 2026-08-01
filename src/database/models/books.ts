import { HydratedDocument, InferSchemaType, model, Schema } from 'mongoose';

const bookSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    rating: {
      type: Number,
      required: true,
    },
    autor: {
      type: String,
      required: true,
    },
    ganre: {
      type: String,
      required: true,
      enum: ['horror', 'adventure', 'fantasy'],
    },
    isBestseller: {
      type: Boolean,
      default: false,
    },
  },
  {
    versionKey: false,
    timestamps: true,
  },
);

export type Book = InferSchemaType<typeof bookSchema>;
export type BookDocument = HydratedDocument<Book>;

export const BooksCollection = model<Book>('books', bookSchema);
