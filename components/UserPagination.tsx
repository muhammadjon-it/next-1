
"use client";

import { useUserStore } from "@/store/user.store";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  totalPages: number;
};

export default function UserPagination({ totalPages }: Props) {
  const page = useUserStore((state) => state.page);
  const setPage = useUserStore((state) => state.setPage);

  if (totalPages <= 1) return null;

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className="rounded-lg border p-2 disabled:opacity-40"
      >
        <ChevronLeft size={20} />
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
        (number) => (
          <button
            key={number}
            onClick={() => setPage(number)}
            className={`h-10 w-10 rounded-lg border ${
              page === number
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            {number}
          </button>
        )
      )}

      <button
        disabled={page >= totalPages}
        onClick={() => setPage(page + 1)}
        className="rounded-lg border p-2 disabled:opacity-40"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
