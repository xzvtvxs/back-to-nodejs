export interface GetCarsParams {
  model?: string;
  year?: number;
  minYear?: number;
  maxYear?: number;
  price?: number;
  minPrice?: number;
  maxPrice?: number;
  engineType?: 'electric motor' | 'internal combustion engine';
  isNewCar?: boolean;
  page?: number;
  perPage?: number;
}
