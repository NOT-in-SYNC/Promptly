"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav style={{ display: "flex", alignItems: "center", gap: "4px" }}>
      {[
        { href: "/dashboard", label: "Dashboard" },
        { href: "/history",   label: "History" },
      ].map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className="dash-nav-link"
            style={{
              color: active ? "var(--text-primary)" : undefined,
              background: active ? "rgba(255,255,255,0.04)" : undefined,
            }}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
