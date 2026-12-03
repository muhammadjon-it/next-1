
import { create } from "zustand";
import type { Todo } from "@/types/todo.types";

type TodoStatus = "all" | "completed" | "pending";
type TodoPriority = "all" | "low" | "medium" | "high";
type SortOrder = "asc" | "desc";

type TodoStore = {
  isOpen: boolean;
  editingTodo: Todo | null;

  openAdd: () => void;
  openEdit: (todo: Todo) => void;
  closeDialog: () => void;

  search: string;
  setSearch: (value: string) => void;

  status: TodoStatus;
  setStatus: (value: TodoStatus) => void;

  priority: TodoPriority;
  setPriority: (value: TodoPriority) => void;

  sortOrder: SortOrder;
  setSortOrder: (value: SortOrder) => void;

  page: number;
  setPage: (value: number) => void;

  resetFilters: () => void;
};

export const useTodoStore = create<TodoStore>((set) => ({
  isOpen: false,
  editingTodo: null,

  openAdd: () =>
    set({
      isOpen: true,
      editingTodo: null,
    }),

  openEdit: (todo) =>
    set({
      isOpen: true,
      editingTodo: todo,
    }),

  closeDialog: () =>
    set({
      isOpen: false,
      editingTodo: null,
    }),

  search: "",

  setSearch: (value) =>
    set({ search: value, page: 1 }),

  status: "all",

  setStatus: (value) =>
    set({ status: value, page: 1 }),

  priority: "all",

  setPriority: (value) =>
    set({ priority: value, page: 1 }),

  sortOrder: "desc",

  setSortOrder: (value) =>
    set({ sortOrder: value, page: 1 }),

  page: 1,

  setPage: (value) =>
    set({ page: value }),

  resetFilters: () =>
    set({
      search: "",
      status: "all",
      priority: "all",
      sortOrder: "desc",
      page: 1,
    }),
}));
