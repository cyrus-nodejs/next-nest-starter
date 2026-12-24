export type ApiResponse<T> = {
  data: T;
  meta?: { page: number; limit: number; total: number; totalPages: number };
};

export type SortOrder = "asc" | "desc";
