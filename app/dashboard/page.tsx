import { auth } from "@/auth";

export default async function DashboardPage() {
  const session = await auth();

  return (
    <div className="h-full flex justify-center items-center">
      <h1>
        Welcome <span className="text-blue-500">{session?.user?.email}</span> to the Dashboard!
      </h1>
    </div>
  );
}
