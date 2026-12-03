import UserList from "@/components/UserList";
import UserDialog from "@/components/UserDialog";
import AddUserButton from "@/components/AddUserButton";
import UserFilters from "@/components/UserFilters";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 p-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Users Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage users and their tasks
          </p>
        </div>

        <AddUserButton />
      </header>

      <UserFilters />

      <UserList />

      <UserDialog />
    </main>
  );
}