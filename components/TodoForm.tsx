
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  todoSchema,
  createTodoSchema,
  type TodoFormValues,
} from "@/schemas/todo.schema";

import {
  useCreateTodo,
  useUpdateTodo,
} from "@/hooks/useTodos";

import { useTodoStore } from "@/store/todo.store";

type Props = {
  userId: number;
};

export default function TodoForm({ userId }: Props) {
  const { editingTodo, closeDialog } = useTodoStore();

  const createMutation = useCreateTodo();
  const updateMutation = useUpdateTodo();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TodoFormValues>({
    resolver: zodResolver(
      editingTodo ? todoSchema : createTodoSchema
    ),

    defaultValues: {
      name: editingTodo?.name ?? "",
      description: editingTodo?.description ?? "",
      priority: editingTodo?.priority ?? "medium",
      dueDate: editingTodo?.dueDate ?? "",
    },
  });

  const onSubmit = (values: TodoFormValues) => {
    // EDIT TODO
    if (editingTodo) {
      updateMutation.mutate(
        {
          id: editingTodo.id,

          values: {
            name: values.name,
            description: values.description,
            priority: values.priority,
            dueDate: values.dueDate || undefined,
            userId,
          },
        },
        {
          onSuccess: () => closeDialog(),
        }
      );

      return;
    }

    // CREATE TODO
    const formData = new FormData();

    formData.append("name", values.name);
    formData.append("description", values.description);
    formData.append("priority", values.priority);
    formData.append("userId", String(userId));

    if (values.dueDate) {
      formData.append("dueDate", values.dueDate);
    }

    if (values.images) {
      Array.from(values.images).forEach((file) => {
        formData.append("images", file);
      });
    }

    createMutation.mutate(formData, {
      onSuccess: () => closeDialog(),
    });
  };

  const isPending =
    createMutation.isPending ||
    updateMutation.isPending;

  const error = editingTodo
    ? updateMutation.error
    : createMutation.error;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >
      {/* Name */}
      <div>
        <label>Name</label>

        <input
          {...register("name")}
          placeholder="Enter task name"
          className="w-full rounded-lg border p-3"
        />

        <p className="text-sm text-red-500">
          {errors.name?.message}
        </p>
      </div>

      {/* Description */}
      <div>
        <label>Description</label>

        <textarea
          {...register("description")}
          placeholder="Enter description"
          className="w-full rounded-lg border p-3"
          rows={3}
        />

        <p className="text-sm text-red-500">
          {errors.description?.message}
        </p>
      </div>

      {/* Priority */}
      <div>
        <label>Priority</label>

        <select
          {...register("priority")}
          className="w-full rounded-lg border p-3"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {/* Due Date */}
      <div>
        <label>Due Date</label>

        <input
          type="date"
          {...register("dueDate")}
          className="w-full rounded-lg border p-3"
        />
      </div>

      {/* Images — only for Add */}
      {!editingTodo && (
        <div>
          <label>Images</label>

          <input
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.webp,.gif"
            {...register("images")}
            className="w-full rounded-lg border p-3"
          />

          <p className="text-sm text-red-500">
            {errors.images?.message}
          </p>
        </div>
      )}

      {error && (
        <p className="text-sm text-red-500">
          {error.message}
        </p>
      )}

      {/* Buttons */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={closeDialog}
          disabled={isPending}
          className="rounded-lg border px-5 py-2"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white disabled:opacity-50"
        >
          {isPending
            ? "Saving..."
            : editingTodo
              ? "Save Changes"
              : "Create Task"}
        </button>
      </div>
    </form>
  );
}
