"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { ToggleTheme } from "@/components/web/toggleTheme";

export default function Navbar() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const handleLogout = async () => {
    await authClient.signOut();

    router.push("/auth/login");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 text-foreground backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-sm font-semibold">
          Ecommerce
        </Link>

        <div className="flex items-center gap-3">
          <ToggleTheme />

          {isPending ? (
            <span className="text-sm text-muted-foreground">Loading...</span>
          ) : session?.user ? (
            <Button size="sm" variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          ) : (
            <Button asChild size="sm">
              <Link href="/auth/login">Login</Link>
            </Button>
          )}
        </div>
      </nav>
    </header>
  );
}
