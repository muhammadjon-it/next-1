export interface TodoImage {
  id: number;
  url: string;
}

export interface TodoOwner {
  id: number;
  name: string;
}

export interface Todo {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  priority: string;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  userId: number;
  owner: TodoOwner;
  images: TodoImage[];
}

export interface TodoListResponse {
  data: Todo[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}
export type UpdateTodo = {
  name: string;
  description: string;
  priority: "low" | "medium" | "high";
  dueDate?: string;
  userId: number;
};
export type TodoParams = {
  userId?: number;
  search?: string;
  isCompleted?: boolean;
  priority?: "low" | "medium" | "high";
  sortBy?: "createdAt";
  sortOrder?: "asc" | "desc";
  page?: number;
  pageSize?: number;
};
export type TodoStatsResponse = {
  total: number;
  completed: number;
  active: number;
  overdue: number;

  byPriority: {
    low: number;
    medium: number;
    high: number;
  };
};
