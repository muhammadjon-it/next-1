import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import {
  getUsers,
  createUser,
  deleteUser,
  updateUser,
  updateUserStatus,
  getUserById,
} from "@/api/user.api";

// GET
export const useUsers = (
  status?: boolean,
  search?: string,
  page = 1,
  pageSize = 100,
) => {
  return useQuery({
    queryKey: ["users", status, search, page, pageSize],
    queryFn: () => getUsers(status, search, page, pageSize),
  });
};

// POST
export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });
};

// DELETE
export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });

      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });
};

// EDIT
export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });

      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });
};

// PATCH
export const useUpdateUserStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserStatus,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });
};

export const useUserById = (id: number) => {
  return useQuery({
    queryKey: ["users", "detail", id],
    queryFn: () => getUserById(id),
    enabled: Number.isInteger(id) && id > 0,
  });
};
