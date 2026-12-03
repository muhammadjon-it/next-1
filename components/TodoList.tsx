
"use client";

import { useTodos } from "@/hooks/useTodos";
import TodoCard from "./TodoCard";
import TodoPagination from "./TodoPagination";

type Props = {
  userId: number;
};

export default function TodoList({ userId }: Props) {
  const { data, isLoading, isError, error } =
    useTodos(userId);

  if (isLoading) {
    return (
      <p className="py-10 text-center text-gray-500">
        Loading tasks...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="py-10 text-center text-red-500">
        {error.message}
      </p>
    );
  }

  const todos = data?.data ?? [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Total tasks: {data?.totalCount ?? 0}
        </p>

        {!!data?.totalPages && (
          <p className="text-sm text-gray-500">
            Page {data.page} of {data.totalPages}
          </p>
        )}
      </div>

      {todos.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center text-gray-500">
          No tasks found.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {todos.map((todo) => (
            <TodoCard key={todo.id} todo={todo} />
          ))}
        </div>
      )}

      <TodoPagination
        totalPages={data?.totalPages ?? 0}
      />
    </div>
  );
}
