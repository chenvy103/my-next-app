export interface PagiMeta {
  currentPage: number;
  lastPage: number;
  perPage: number;
  total: number;
}

export interface Paginator<T> {
  items: T[];
  meta: PagiMeta;
}

export function createPaginator<T>(
  items: T[],
  total: number,
  page: number = 1,
  limit: number = 25,
): Paginator<T> {
  return {
    items,
    meta: {
      currentPage: page,
      lastPage: Math.ceil(total / limit),
      perPage: limit,
      total,
    },
  };
}
