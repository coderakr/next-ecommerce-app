"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold">Welcome to the Home Page!</h1>
      <div>
        <button onClick={() => router.push("/auth/login")}>login</button>
      </div>
    </main>
  );
}
