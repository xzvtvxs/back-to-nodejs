import { HydratedDocument, InferSchemaType, model, Schema } from 'mongoose';

const carSchema = new Schema(
  {
    model: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    engineType: {
      type: String,
      required: true,
      enum: ['electric motor', 'internal combustion engine'],
    },
    isNewCar: {
      type: Boolean,
      default: true,
    },
  },
  {
    versionKey: false,
    timestamps: true,
  },
);

export type Car = InferSchemaType<typeof carSchema>;
export type CarDocumet = HydratedDocument<Car>;

export const CarsCollection = model<Car>('cars', carSchema);
