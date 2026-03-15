"use client";

import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import LogoText from "@/components/LogoText";

export function Navbar() {
  const { isSignedIn, isLoaded } = useAuth();

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        background: "rgba(10,10,10,0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <style>{`
        .navbar-link {
          font-family: var(--font-sans);
          font-size: 14px;
          color: #888888;
          text-decoration: none;
          padding: 8px 16px;
          border-radius: 8px;
          transition: color 0.2s ease, opacity 0.2s ease;
        }
        .navbar-link:hover {
          color: #F5F5F0;
        }
        
        /* The accent button styling */
        .navbar-btn-accent {
          font-family: var(--font-sans);
          font-size: 13px;
          font-weight: 500;
          color: white;
          text-decoration: none;
          padding: 8px 20px;
          border-radius: 8px;
          background: var(--accent);
          transition: opacity 0.2s ease;
          box-shadow: 0 0 20px rgba(124,92,252,0.35);
        }
        .navbar-btn-accent:hover {
          opacity: 0.9;
        }
      `}</style>

      {/* Logo Component */}
      <Link href="/" style={{ textDecoration: "none" }}>
        <LogoText />
      </Link>

      {/* Right side — only rendered once Clerk is loaded */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", opacity: isLoaded ? 1 : 0, transition: "opacity 0.2s" }}>
        {isSignedIn ? (
          <Link href="/dashboard" className="navbar-link">
            Dashboard
          </Link>
        ) : (
          <>
            <Link href="/sign-in" className="navbar-link">
              Sign in
            </Link>
            <Link href="/sign-up" className="navbar-btn-accent">
              Get started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
