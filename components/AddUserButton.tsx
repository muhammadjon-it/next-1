"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/store/user.store";

export default function AddUserButton() {
  const openAdd = useUserStore(
    (state) => state.openAdd
  );

  return (
    <Button onClick={openAdd}>
      <Plus size={18} />
      Add User
    </Button>
  );
}