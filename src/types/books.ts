export interface GetBooksParams {
  title?: string;
  description?: string;
  rating?: number;
  minRating?: number;
  maxRating?: number;
  autor?: string;
  ganre?: 'horror' | 'adventure' | 'fantasy';
  isBestseller?: boolean;
  isCurrenYear?: boolean;
  page?: number;
  perPage?: number;
}
