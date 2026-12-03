
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { useUserStore } from "@/store/user.store";
import UserForm from "./UserForm";

export default function UserDialog() {
  const { isOpen, editingUser, closeDialog } =
    useUserStore();

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) closeDialog();
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {editingUser ? "Edit User" : "Create User"}
          </DialogTitle>

          <DialogDescription>
            {editingUser
              ? "Update user information."
              : "Enter new user information."}
          </DialogDescription>
        </DialogHeader>

        {isOpen && (
          <UserForm key={editingUser?.id ?? "create"} />
        )}
      </DialogContent>
    </Dialog>
  );
}
