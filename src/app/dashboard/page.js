"use client";
import { useSession } from "next-auth/react";

export default function Dashboard() {
  const { data: session } = useSession();

  if (!session) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-green-700">
        Welcome, {session.user?.name}
      </h1>

      {session.user.role === "Customer" && (
        <p className="mt-4">🌱 Browse plants & subscriptions</p>
      )}
      {session.user.role === "NurseryOwner" && (
        <p className="mt-4">🌿 Manage your nursery inventory</p>
      )}
    </div>
  );
}