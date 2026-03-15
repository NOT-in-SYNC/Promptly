import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { DashboardNav } from "@/components/dashboard/DashboardNav";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        overflow: "hidden",
        background: "transparent",
        color: "var(--text-primary)",
        fontFamily: "var(--font-sans)",
      }}
    >
      {/* ── Top Navbar ─────────────────────────── */}
      <header
        style={{
          height: "60px",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          background: "rgba(10,10,10,0.8)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border)",
          zIndex: 50,
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          className="link-hover"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "20px",
            letterSpacing: "-0.01em",
          }}
        >
          Promptly
        </Link>

        {/* Center nav — client component (uses usePathname + CSS hover) */}
        <DashboardNav />

        {/* User button */}
        <UserButton
          appearance={{
            elements: {
              userButtonAvatarBox: "w-8 h-8",
              userButtonPopoverCard: "bg-[#111111] border border-[#1E1E1E] shadow-2xl",
            },
          }}
        />
      </header>

      {/* ── Main content ───────────────────────── */}
      <main style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {children}
      </main>
    </div>
  );
}
