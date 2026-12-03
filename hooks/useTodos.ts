import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import {
  getTodos,
  createTodo,
  deleteTodo,
  deleteTodoImage,
  toggleTodoStatus,
  updateTodo,
  addTodoImages,
  getTodoById,
  getTodoStats,
} from "@/api/todo.api";

import { useTodoStore } from "@/store/todo.store";
import type { TodoParams } from "@/types/todo.types";

// GET

export const useTodos = (userId: number) => {
  const { search, status, priority, sortOrder, page } = useTodoStore();

  const params: TodoParams = {
    userId,
    search: search.trim() || undefined,

    isCompleted: status === "all" ? undefined : status === "completed",

    priority: priority === "all" ? undefined : priority,

    sortBy: "createdAt",
    sortOrder,
    page,
    pageSize: 9,
  };

  return useQuery({
    queryKey: ["todos", params],
    queryFn: () => getTodos(params),
    enabled: Number.isInteger(userId) && userId > 0,
  });
};

// POST

export const useCreateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodo,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });
};

export const useDeleteTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTodo,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });
};

export const useDeleteTodoImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTodoImage,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });
};

export const useToggleTodoStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: toggleTodoStatus,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });
};

export const useUpdateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTodo,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });
};

export const useAddTodoImages = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addTodoImages,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });
};

export const useTodoById = (id: number) => {
  return useQuery({
    queryKey: ["todos", "detail", id],
    queryFn: () => getTodoById(id),
    enabled: Number.isInteger(id) && id > 0,
  });
};

export const useTodoStats = (userId: number) => {
  return useQuery({
    queryKey: ["todos", "stats", userId],

    queryFn: () => getTodoStats(userId),

    enabled: Number.isInteger(userId) && userId > 0,
  });
};
