"use client";

import Link from "next/link";

import { UserRound, ArrowRight, Trash2, Pencil } from "lucide-react";

import type { User } from "@/types/user.types";
import { useDeleteUser, useUpdateUserStatus } from "@/hooks/useUsers";
import { useUserStore } from "@/store/user.store";
import { Button } from "@/components/ui/button";

type Props = {
  user: User;
};

export default function UserCard({ user }: Props) {
  const deleteMutation = useDeleteUser();

  const openEdit = useUserStore((state) => state.openEdit);

  const statusMutation = useUpdateUserStatus();

  return (
    <div className="space-y-4 rounded-xl border p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="rounded-full bg-blue-100 p-3 text-blue-600">
          <UserRound size={24} />
        </div>

        <div>
          <h2 className="text-lg font-semibold">{user.name}</h2>

          <p className="text-sm text-gray-500">Age: {user.age}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={user.status}
            disabled={statusMutation.isPending}
            onChange={(e) =>
              statusMutation.mutate({
                id: user.id,
                status: e.target.checked,
              })
            }
            className="h-4 w-4 cursor-pointer accent-blue-600"
          />

          {user.status ? "Active" : "Inactive"}
        </label>

        {statusMutation.isError && (
          <p className="text-sm text-red-500">{statusMutation.error.message}</p>
        )}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Edit user"
            onClick={() => openEdit(user)}
          >
            <Pencil size={16} />
          </Button>

          <Button
            variant="destructive"
            size="icon"
            aria-label="Delete user"
            disabled={deleteMutation.isPending}
            onClick={() => deleteMutation.mutate(user.id)}
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </div>

      {deleteMutation.isError && (
        <p className="text-sm text-red-500">{deleteMutation.error.message}</p>
      )}

      <Link
        href={`/users/${user.id}`}
        className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 p-3 text-white transition hover:bg-blue-700"
      >
        View Tasks
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
