
"use client";

import { Search, RotateCcw } from "lucide-react";
import { useTodoStore } from "@/store/todo.store";

export default function TodoFilters() {
  const {
    search,
    setSearch,
    status,
    setStatus,
    priority,
    setPriority,
    sortOrder,
    setSortOrder,
    resetFilters,
  } = useTodoStore();

  return (
    <div className="grid gap-3 rounded-2xl border bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5">

      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks..."
          className="h-11 w-full rounded-lg border pl-10 pr-3 text-sm outline-none focus:border-blue-500"
        />
      </div>

      {/* Status */}
      <select
        value={status}
        onChange={(e) =>
          setStatus(e.target.value as typeof status)
        }
        className="h-11 rounded-lg border bg-white px-3 text-sm outline-none"
      >
        <option value="all">All statuses</option>
        <option value="completed">Completed</option>
        <option value="pending">Pending</option>
      </select>

      {/* Priority */}
      <select
        value={priority}
        onChange={(e) =>
          setPriority(e.target.value as typeof priority)
        }
        className="h-11 rounded-lg border bg-white px-3 text-sm outline-none"
      >
        <option value="all">All priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      {/* Sorting */}
      <select
        value={sortOrder}
        onChange={(e) =>
          setSortOrder(e.target.value as typeof sortOrder)
        }
        className="h-11 rounded-lg border bg-white px-3 text-sm outline-none"
      >
        <option value="desc">Newest first</option>
        <option value="asc">Oldest first</option>
      </select>

      {/* Reset */}
      <button
        type="button"
        onClick={resetFilters}
        className="flex h-11 items-center justify-center gap-2 rounded-lg border text-sm text-gray-600 transition hover:bg-gray-100"
      >
        <RotateCcw size={16} />
        Reset filters
      </button>

    </div>
  );
}
