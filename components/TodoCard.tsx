"use client";

import type { Todo } from "@/types/todo.types";
import { useDeleteTodo } from "@/hooks/useTodos";
import { useTodoStore } from "@/store/todo.store";
import { Pencil, Trash2 } from "lucide-react";
import TodoImages from "./TodoImages";
import { useToggleTodoStatus } from "@/hooks/useTodos";
import TodoInfoDialog from "./TodoInfoDialog";

type Props = {
  todo: Todo;
};

export default function TodoCard({ todo }: Props) {
  const deleteMutation = useDeleteTodo();

  const openEdit = useTodoStore((state) => state.openEdit);
  const statusMutation = useToggleTodoStatus();

  return (
    <div className="space-y-4 rounded-xl border p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{todo.name}</h3>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            todo.priority === "high"
              ? "bg-red-100 text-red-600"
              : todo.priority === "medium"
                ? "bg-yellow-100 text-yellow-600"
                : "bg-green-100 text-green-600"
          }`}
        >
          {todo.priority}
        </span>
      </div>

      <p className="text-gray-500">{todo.description}</p>

      <TodoImages todoId={todo.id} images={todo.images} />

      <p className="text-sm text-gray-500">
        Due date: {todo.dueDate ?? "No deadline"}
      </p>

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={todo.isCompleted}
            disabled={statusMutation.isPending}
            onChange={() => statusMutation.mutate(todo.id)}
            className="h-4 w-4 cursor-pointer accent-green-600"
          />

          <span className="text-sm">
            {todo.isCompleted ? "Active" : "Inactive"}
          </span>
        </label>
        {statusMutation.isError && (
          <p className="text-sm text-red-500">{statusMutation.error.message}</p>
        )}
        <div className="flex gap-2">
            
          <TodoInfoDialog todoId={todo.id} />

          <button
            type="button"
            onClick={() => openEdit(todo)}
            className="rounded-lg bg-blue-50 p-2 text-blue-600"
            aria-label="Edit task"
          >
            <Pencil size={18} />
          </button>

          <button
            type="button"
            disabled={deleteMutation.isPending}
            onClick={() => deleteMutation.mutate(todo.id)}
            className="rounded-lg bg-red-50 p-2 text-red-600 disabled:opacity-50"
            aria-label="Delete task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {deleteMutation.isError && (
        <p className="text-sm text-red-500">{deleteMutation.error.message}</p>
      )}
    </div>
  );
}
