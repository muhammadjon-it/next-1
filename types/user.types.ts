export interface User {
  id: number;
  name: string;
  age: number;
  status: boolean;
  createdAt: string;
}

export interface UserListResponse {
  data: User[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}