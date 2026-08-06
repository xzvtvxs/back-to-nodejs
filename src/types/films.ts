export interface GetFilmsParams {
  title?: string;
  director?: string;
  descriptions?: string;
  year?: number;
  isCurrentYear?: boolean;
  ganre?: string;
  isBestSeller?: boolean;
  page?: number;
  perPage?: number;
}
