"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { userSchema, type UserFormValues } from "@/schemas/user.schema";

import { useCreateUser, useUpdateUser } from "@/hooks/useUsers";

import { useUserStore } from "@/store/user.store";
import { Button } from "@/components/ui/button";

export default function UserForm() {
  const { editingUser, closeDialog } = useUserStore();

  const createMutation = useCreateUser();
  const updateMutation = useUpdateUser();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),

    defaultValues: {
      name: editingUser?.name ?? "",
      age: editingUser?.age,
      status: editingUser?.status ?? true,
    },
  });

  const onSubmit = (values: UserFormValues) => {
    console.log("Form values:", values);

    if (editingUser) {
      updateMutation.mutate(
        {
          id: editingUser.id,
          values,
        },
        {
          onSuccess: () => closeDialog(),
        },
      );
    } else {
      createMutation.mutate(values, {
        onSuccess: () => closeDialog(),
      });
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  const error = editingUser ? updateMutation.error : createMutation.error;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium">
          Name
        </label>

        <input
          id="name"
          type="text"
          placeholder="Enter name"
          autoComplete="off"
          {...register("name")}
          className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
        />

        <p className="text-sm text-red-500">{errors.name?.message}</p>
      </div>

      <div className="space-y-2">
        <label htmlFor="age" className="text-sm font-medium">
          Age
        </label>

        <input
          id="age"
          type="number"
          placeholder="Enter age"
          {...register("age", {
            valueAsNumber: true,
          })}
          className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
        />

        <p className="text-sm text-red-500">{errors.age?.message}</p>
      </div>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          {...register("status")}
          className="h-4 w-4 cursor-pointer accent-blue-600"
        />
        Active User
      </label>

      {error && <p className="text-sm text-red-500">{error.message}</p>}

      <div className="flex justify-end gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          disabled={isPending}
          onClick={closeDialog}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={isPending}
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          {isPending
            ? "Saving..."
            : editingUser
              ? "Save Changes"
              : "Create User"}
        </Button>
      </div>
    </form>
  );
}
