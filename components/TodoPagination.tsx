
"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationEllipsis,
} from "@/components/ui/pagination";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTodoStore } from "@/store/todo.store";

type Props = {
  totalPages: number;
};

export default function TodoPagination({
  totalPages,
}: Props) {
  const { page, setPage } = useTodoStore();

  if (totalPages <= 1 && page === 1) return null;

  const pages = Array.from(
    new Set([1, page - 1, page, page + 1, totalPages])
  )
    .filter((item) => item >= 1 && item <= totalPages)
    .sort((a, b) => a - b);

  return (
    <Pagination className="mt-6">
      <PaginationContent>
        <PaginationItem>
          <button
            type="button"
            aria-label="Previous page"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="flex h-9 items-center gap-1 rounded-md px-3 text-sm hover:bg-gray-100 disabled:opacity-40"
          >
            <ChevronLeft size={16} />
            Previous
          </button>
        </PaginationItem>

        {pages.map((item, index) => (
          <PaginationItem
            key={item}
            className="flex items-center"
          >
            {index > 0 && item - pages[index - 1] > 1 && (
              <PaginationEllipsis />
            )}

            <button
              type="button"
              aria-current={page === item ? "page" : undefined}
              onClick={() => setPage(item)}
              className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm transition ${
                page === item
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {item}
            </button>
          </PaginationItem>
        ))}

        <PaginationItem>
          <button
            type="button"
            aria-label="Next page"
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
            className="flex h-9 items-center gap-1 rounded-md px-3 text-sm hover:bg-gray-100 disabled:opacity-40"
          >
            Next
            <ChevronRight size={16} />
          </button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
