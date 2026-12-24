import { FilterQueryDto } from './filter-query.dto';

export interface FilterConfig {
  /** Prisma scalar fields searched with case-insensitive contains. */
  searchFields?: readonly string[];
  /** Allow-listed enum field and its permitted values. */
  enumField?: string;
  enumValues?: readonly string[];
  /** Allow-listed relation foreign-key field. */
  relationField?: string;
  /** Date field used for the inclusive range (defaults to createdAt). */
  dateField?: string;
}

/** Build a safe Prisma-compatible where object from validated DTO fields and resource allow-lists. */
export function buildWhere(query: FilterQueryDto, config: FilterConfig): Record<string, unknown> {
  const where: Record<string, unknown> = {};
  const dateField = config.dateField ?? 'createdAt';
  if (query.from || query.to) {
    where[dateField] = {
      ...(query.from ? { gte: new Date(query.from) } : {}),
      ...(query.to ? { lte: new Date(query.to) } : {}),
    };
  }
  if (query.search?.trim() && config.searchFields?.length) {
    where.OR = config.searchFields.map((field) => ({ [field]: { contains: query.search!.trim(), mode: 'insensitive' } }));
  }
  if (query.status && config.enumField && config.enumValues?.includes(query.status)) {
    where[config.enumField] = query.status;
  }
  if (query.relationId && config.relationField) where[config.relationField] = query.relationId;
  return where;
}
