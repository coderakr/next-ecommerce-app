"use client";

// delete this
// backup home page

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function Home() {
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();

    router.push("/auth/login");
    router.refresh();
  };

  return (
    <div>
      <h1>Home Page</h1>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
