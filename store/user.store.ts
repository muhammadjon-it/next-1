import { create } from "zustand";
import type { User } from "@/types/user.types";

type UserFilter = "all" | "active" | "inactive";

type UserStore = {
  // Dialog
  isOpen: boolean;
  editingUser: User | null;
  page: number;

  setPage: (page: number) => void;
  openAdd: () => void;
  openEdit: (user: User) => void;
  closeDialog: () => void;

  // Search
  search: string;
  setSearch: (value: string) => void;

  // Filter
  filter: UserFilter;
  setFilter: (value: UserFilter) => void;
};

export const useUserStore = create<UserStore>((set) => ({
  page: 1,

  setPage: (page) => set({ page }),
  
  isOpen: false,
  editingUser: null,

  openAdd: () =>
    set({
      isOpen: true,
      editingUser: null,
    }),

  openEdit: (user) =>
    set({
      isOpen: true,
      editingUser: user,
    }),

  closeDialog: () =>
    set({
      isOpen: false,
      editingUser: null,
    }),

  search: "",
  setSearch: (value) => set({ search: value, page: 1 }),

  filter: "all",
  setFilter: (value) => set({ filter: value, page: 1 }),
}));
