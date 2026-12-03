import { api } from "./axios";
import type { User, UserListResponse } from "@/types/user.types";
import type { UserFormValues } from "@/schemas/user.schema";

// GET
export const getUsers = async (
  status?: boolean,
  search?: string,
  page = 1,
  pageSize = 100,
) => {
  const { data } = await api.get<UserListResponse>("/users", {
    params: {
      status,
      search,
      page,
      pageSize,
    },
  });

  return data;
};

// POST
export const createUser = async (values: UserFormValues) => {
  const { data } = await api.post<User>("/users", values);

  return data;
};

// DELETE
export const deleteUser = async (id: number) => {
  await api.delete(`/users/${id}`);
};

// PUT
export const updateUser = async ({
  id,
  values,
}: {
  id: number;
  values: UserFormValues;
}) => {
  const { data } = await api.put<User>(`/users/${id}`, values);

  return data;
};

// PATCH

export const updateUserStatus = async ({
  id,
  status,
}: {
  id: number;
  status: boolean;
}) => {
  const { data } = await api.patch<User>(`/users/${id}/status`, { status });

  return data;
};

export const getUserById = async (id: number) => {
  const { data } = await api.get<User>(`/users/${id}`);

  return data;
};