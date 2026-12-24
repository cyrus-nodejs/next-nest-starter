import { PaginationQueryDto } from "./pagination-query.dto";

export function getPagination(query: PaginationQueryDto) {
  const page = Math.max(1, query.page ?? 1);
  const limit = Math.min(100, Math.max(1, query.limit ?? 20));
  return { skip: (page - 1) * limit, take: limit, page, limit };
}

export function getPaginationMeta(page: number, limit: number, total: number) {
  return { page, limit, total, totalPages: Math.ceil(total / limit) };
}

/**
 * Use only after validating sortBy against a resource-specific allow-list.
 * Never pass raw client input directly into Prisma orderBy.
 */
export function safeSort<T extends string>(
  requested: string | undefined,
  allowed: readonly T[],
  fallback: T
): T {
  return allowed.includes(requested as T) ? (requested as T) : fallback;
}
