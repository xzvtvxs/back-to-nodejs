export interface GetFilmsParams {
  title?: string;
  director?: string;
  descriptions?: string;
  year?: number;
  isCurrentYear?: boolean;
  ganre?: 'horror' | 'adventure' | 'dramma' | 'crime';
  isBestSeller?: boolean;
  page?: number;
  perPage?: number;
}
