
"use client";

import { useUserStore } from "@/store/user.store";
import { Search } from "lucide-react";

export default function UserFilters() {
  const search = useUserStore((state) => state.search);
  const setSearch = useUserStore((state) => state.setSearch);

  const filter = useUserStore((state) => state.filter);
  const setFilter = useUserStore((state) => state.setFilter);

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-3 top-3.5 text-gray-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users..."
          className="w-full rounded-lg border py-3 pl-10 pr-3"
        />
      </div>

      <select
        value={filter}
        onChange={(e) =>
          setFilter(
            e.target.value as "all" | "active" | "inactive"
          )
        }
        className="rounded-lg border p-3"
      >
        <option value="all">All Users</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
    </div>
  );
}
