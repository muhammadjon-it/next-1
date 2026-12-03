"use client";

import { Plus } from "lucide-react";
import { useTodoStore } from "@/store/todo.store";

export default function AddTodoButton() {
  const openAdd = useTodoStore(
    (state) => state.openAdd
  );

  return (
    <button
      onClick={openAdd}
      className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white"
    >
      <Plus size={18} />
      Add Task
    </button>
  );
}