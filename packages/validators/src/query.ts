import { z } from "zod";

/**
 * A filter that accepts one value or several. Query strings carry a single
 * value as a string (`?status=confirmed`) and several as repeated keys
 * (`?status=pending&status=confirmed`); JSON bodies send an array. Both
 * parse to a de-duplicated array.
 */
export function oneOrMany<T extends z.ZodType>(item: T) {
  return z
    .union([item, z.array(item).max(100)])
    .transform((value): z.output<T>[] => [
      ...new Set(Array.isArray(value) ? value : [value]),
    ]);
}

/** A trimmed, non-empty search term. */
export const searchTerm = z.string().trim().min(1).max(200);

/** One page of a list. `page` starts at 1. */
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).max(10_000).default(1),
  pageSize: z.coerce.number().int().min(1).max(200).default(50),
});

export type Pagination = z.output<typeof paginationSchema>;

/** The envelope every paginated admin list answers with. */
export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
