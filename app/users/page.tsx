import UserForm from "@/components/UserForm";

export default function UsersPage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="mb-6 text-3xl font-bold">
        Users Management
      </h1>

      <UserForm />
    </main>
  );
}