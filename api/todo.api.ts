import { api } from "./axios";
import type { TodoListResponse } from "@/types/todo.types";
import type { UpdateTodo } from "@/types/todo.types";
import type { TodoParams } from "@/types/todo.types";
import type { TodoStatsResponse } from "@/types/todo.types";
// GET

export const getTodos = async (params: TodoParams) => {
  const { data } = await api.get<TodoListResponse>("/todos", { params });

  return data;
};

// POST

export const createTodo = async (formData: FormData) => {
  const { data } = await api.post<Todo>("/todos", formData);

  return data;
};

export const deleteTodo = async (id: number) => {
  await api.delete(`/todos/${id}`);
};

export const deleteTodoImage = async (imageId: number) => {
  await api.delete(`/todos/images/${imageId}`);
};

export const toggleTodoStatus = async (id: number) => {
  const { data } = await api.patch(`/todos/${id}/status`);

  return data;
};

export const updateTodo = async ({
  id,
  values,
}: {
  id: number;
  values: UpdateTodo;
}) => {
  const { data } = await api.put<Todo>(`/todos/${id}`, values);

  return data;
};

export const addTodoImages = async ({
  id,
  formData,
}: {
  id: number;
  formData: FormData;
}) => {
  const { data } = await api.post<Todo>(`/todos/${id}/images`, formData);

  return data;
};

export const getTodoById = async (id: number) => {
  const { data } = await api.get<Todo>(`/todos/${id}`);

  return data;
};

export const getTodoStats = async (userId: number) => {
  const { data } = await api.get<TodoStatsResponse>("/todos/stats", {
    params: { userId },
  });

  return data;
};
