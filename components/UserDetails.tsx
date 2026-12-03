"use client";

import Link from "next/link";
import { ArrowLeft, UserRound } from "lucide-react";
import { useUserById } from "@/hooks/useUsers";
import TodoList from "./TodoList";
import AddTodoButton from "./AddTodoButton";
import TodoDialog from "./TodoDialog";
import TodoStats from "./TodoStats";
import TodoFilters from "./TodoFilters";

type Props = {
  userId: number;
};

export default function UserDetails({ userId }: Props) {
  const { data: user, isLoading, isError, error } = useUserById(userId);

  if (isLoading) {
    return <p>Loading user...</p>;
  }

  if (isError) {
    return <p>{error.message}</p>;
  }

  if (!user) {
    return <p>User not found.</p>;
  }

  return (
    <main className="mx-auto max-w-6xl space-y-8 p-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600"
      >
        <ArrowLeft size={18} />
        Back to Users
      </Link>

      <div className="flex items-center gap-5 rounded-2xl border p-6">
        <div className="rounded-full bg-blue-100 p-5 text-blue-600">
          <UserRound size={36} />
        </div>

        <div>
          <h1 className="text-2xl font-bold">{user.name}</h1>

          <p className="text-gray-500">Age: {user.age}</p>

          <p className="text-gray-500">User ID: {user.id}</p>

          <span className={user.status ? "text-green-600" : "text-red-500"}>
            {user.status ? "Active" : "Inactive"}
          </span>
        </div>
      </div>
      <TodoStats userId={userId} />
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Tasks</h2>

          <AddTodoButton />
        </div>

        <TodoFilters />

        <TodoList userId={userId} />

        <TodoDialog userId={userId} />
      </section>
    </main>
  );
}
