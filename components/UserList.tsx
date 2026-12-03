"use client";

import { useEffect } from "react";
import { useUsers } from "@/hooks/useUsers";
import { useUserStore } from "@/store/user.store";

import UserCard from "./UserCard";
import UserPagination from "./UserPagination";

export default function UserList() {
  const search = useUserStore((state) => state.search);
  const filter = useUserStore((state) => state.filter);

  const page = useUserStore((state) => state.page);
  const setPage = useUserStore((state) => state.setPage);

  const status = filter === "all" ? undefined : filter === "active";

  const { data, isLoading, isError, error } = useUsers(status, search, page, 9);

  const totalPages = data?.totalPages;

  useEffect(() => {
    if (totalPages !== undefined && page > totalPages) {
      setPage(Math.max(1, totalPages));
    }
  }, [totalPages, page, setPage]);

  if (isLoading) {
    return <p>Loading users...</p>;
  }

  if (isError) {
    return <p>{error.message}</p>;
  }

  const users = data?.data ?? [];

  if (users.length === 0) {
    return <p>No users found.</p>;
  }

  return (
    <div>
      <p className="mb-4 text-sm text-gray-500">
        Total users: {data?.totalCount}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      <UserPagination totalPages={data?.totalPages ?? 0} />
    </div>
  );
}
