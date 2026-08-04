interface Pagination {
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
  hasNexpage: boolean;
  hasPrevPage: boolean;
}

export const calculetePagination = (
  page: number,
  perPage: number,
  totalItems: number,
): Pagination => {
  const totalPages = Math.ceil(totalItems / perPage);

  return {
    page: page,
    perPage: perPage,
    totalItems: totalItems,
    totalPages: totalPages,
    hasNexpage: page < totalPages,
    hasPrevPage: page > 1,
  };
};
