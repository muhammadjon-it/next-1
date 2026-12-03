
"use client";

import { useState } from "react";

import {
  Info,
  ClipboardList,
  CalendarDays,
  CalendarPlus,
  Clock,
  UserRound,
  Flag,
  CircleCheck,
  Circle,
  Images,
  Loader2,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

import { useTodoById } from "@/hooks/useTodos";

type Props = {
  todoId: number;
};

export default function TodoInfoDialog({ todoId }: Props) {
  const [open, setOpen] = useState(false);

  const {
    data: todo,
    isLoading,
    isError,
    error,
  } = useTodoById(open ? todoId : 0);

  const formatDate = (date?: string | null) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    });
  };

  const priorityStyles = {
    low: "bg-green-50 text-green-700",
    medium: "bg-amber-50 text-amber-700",
    high: "bg-red-50 text-red-700",
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Task information"
          className="rounded-lg bg-gray-100 p-2 text-gray-600 transition hover:bg-blue-100 hover:text-blue-600"
        >
          <Info size={18} />
        </button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl p-6 sm:max-w-xl">

        {/* Header */}
        <DialogHeader>
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <ClipboardList size={25} />
            </div>

            <div>
              <DialogTitle className="text-xl font-semibold">
                Task Details
              </DialogTitle>

              <DialogDescription className="mt-1">
                Task #{todoId}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Loading */}
        {isLoading && (
          <div className="flex items-center justify-center gap-3 py-16 text-gray-500">
            <Loader2
              size={22}
              className="animate-spin"
            />
            Loading task...
          </div>
        )}

        {/* Error */}
        {isError && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error.message}
          </div>
        )}

        {todo && (
          <div className="space-y-6">

            {/* Main information */}
            <div className="space-y-3 border-t pt-5">
              <h2 className="break-words text-2xl font-bold tracking-tight">
                {todo.name}
              </h2>

              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-gray-500">
                {todo.description}
              </p>

              <div className="flex flex-wrap gap-2">

                {/* Status */}
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
                    todo.isCompleted
                      ? "bg-green-50 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {todo.isCompleted ? (
                    <CircleCheck size={14} />
                  ) : (
                    <Circle size={14} />
                  )}

                  {todo.isCompleted
                    ? "Completed"
                    : "Pending"}
                </span>

                {/* Priority */}
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium capitalize ${
                    priorityStyles[todo.priority]
                  }`}
                >
                  <Flag size={14} />
                  {todo.priority} priority
                </span>

              </div>
            </div>

            {/* Information grid */}
            <div className="grid grid-cols-2 gap-3">

              {/* Owner */}
              <div className="space-y-2 rounded-xl border bg-gray-50/70 p-4">
                <UserRound
                  size={20}
                  className="text-gray-400"
                />

                <p className="text-xs text-gray-500">
                  Assigned to
                </p>

                <p className="break-words text-sm font-semibold">
                  {todo.owner?.name ?? "No owner"}
                </p>
              </div>

              {/* Due date */}
              <div className="space-y-2 rounded-xl border bg-gray-50/70 p-4">
                <CalendarDays
                  size={20}
                  className="text-gray-400"
                />

                <p className="text-xs text-gray-500">
                  Due date
                </p>

                <p className="text-sm font-semibold">
                  {formatDate(todo.dueDate)}
                </p>
              </div>

              {/* Created */}
              <div className="space-y-2 rounded-xl border bg-gray-50/70 p-4">
                <CalendarPlus
                  size={20}
                  className="text-gray-400"
                />

                <p className="text-xs text-gray-500">
                  Created at
                </p>

                <p className="text-sm font-semibold">
                  {formatDate(todo.createdAt)}
                </p>
              </div>

              {/* Updated */}
              <div className="space-y-2 rounded-xl border bg-gray-50/70 p-4">
                <Clock
                  size={20}
                  className="text-gray-400"
                />

                <p className="text-xs text-gray-500">
                  Last updated
                </p>

                <p className="text-sm font-semibold">
                  {formatDate(todo.updatedAt)}
                </p>
              </div>

            </div>

            {/* Attachments */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-semibold">
                  <Images size={18} />
                  Attachments
                </h3>

                <span className="text-xs text-gray-500">
                  {todo.images?.length ?? 0} images
                </span>
              </div>

              {todo.images?.length ? (
                <div className="grid grid-cols-2 gap-3">
                  {todo.images.map((image) => (
                    <div
                      key={image.id}
                      className="overflow-hidden rounded-xl border"
                    >
                      <img
                        src={image.url}
                        alt={todo.name}
                        className="h-32 w-full object-cover transition duration-300 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed py-8 text-center text-sm text-gray-400">
                  No attachments
                </div>
              )}
            </section>

            {/* Footer */}
            <div className="border-t pt-4">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-full rounded-xl bg-gray-100 py-3 text-sm font-medium transition hover:bg-gray-200"
              >
                Close
              </button>
            </div>

          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
