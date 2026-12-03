
import UserDetails from "@/components/UserDetails";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function UserPage({
  params,
}: Props) {
  const { id } = await params;

  const userId = Number(id);

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    notFound();
  }

  return <UserDetails userId={userId} />;
}
