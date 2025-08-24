import UserTable from "../components/UserTable";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold p-6 flex justify-center underline">User Management Dashboard</h1>
      <UserTable />
    </div>
  );
}
