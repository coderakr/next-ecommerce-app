"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function Home() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const handleLogout = async () => {
    await authClient.signOut();

    router.push("/auth/login");
    router.refresh();
  };

  return (
    <div>
      <h1>Home Page</h1>

      {session?.user ? (
        <div>
          <p>Welcome, {session.user.name}!</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <button onClick={() => router.push("/auth/login")}>Login</button>
      )}
    </div>
  );
}
