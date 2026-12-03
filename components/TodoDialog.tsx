"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { useTodoStore } from "@/store/todo.store";
import TodoForm from "./TodoForm";

type Props = {
  userId: number;
};

export default function TodoDialog({ userId }: Props) {
  const { isOpen, editingTodo, closeDialog } =
    useTodoStore();

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) closeDialog();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {editingTodo ? "Edit Task" : "Create Task"}
          </DialogTitle>

          <DialogDescription>
            Manage user tasks.
          </DialogDescription>
        </DialogHeader>

        {isOpen && (
          <TodoForm
            key={editingTodo?.id ?? "create"}
            userId={userId}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}