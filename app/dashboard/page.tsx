import type { Metadata } from 'next';
import { auth } from "@/auth";

export async function generateMetadata(): Promise<Metadata> {
  const session = await auth()

  return {
    title: {
      absolute: `Dashboard - ${session?.user?.email}`,
    },
  }
}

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
