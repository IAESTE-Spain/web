"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Pagination } from "@payloadcms/ui";

import { formatNumber } from "../labels";

interface PagerProps {
  page: number;
  pageSize: number;
  total: number;
  /** Search param that holds the page number. */
  param?: string;
}

/** "1–50 de 123" and Payload's page buttons, driven by the URL. */
export function Pager({ page, pageSize, total, param = "page" }: PagerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (total === 0) return null;

  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  const go = (next: number) => {
    const search = new URLSearchParams(searchParams.toString());
    if (next <= 1) search.delete(param);
    else search.set(param, String(next));
    const query = search.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  return (
    <div className="iaeste-pager">
      {totalPages > 1 ? (
        <Pagination
          page={page}
          totalPages={totalPages}
          hasPrevPage={page > 1}
          hasNextPage={page < totalPages}
          prevPage={page - 1}
          nextPage={page + 1}
          numberOfNeighbors={1}
          onChange={go}
        />
      ) : null}
      <span className="iaeste-pager__info">
        {formatNumber(from)}–{formatNumber(to)} de {formatNumber(total)}
      </span>
    </div>
  );
}
