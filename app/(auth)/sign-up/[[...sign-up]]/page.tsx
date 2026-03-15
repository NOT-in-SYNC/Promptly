import Link from "next/link";
import { SignUp } from "@clerk/nextjs";
import { dark } from "@clerk/themes";

export default function SignUpPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "transparent",
        padding: "24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Gradient mesh background */}
      <div className="gradient-mesh" />
      <div className="grid-overlay" />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
        {/* Logo */}
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "28px",
            color: "var(--text-primary)",
            textDecoration: "none",
            letterSpacing: "-0.01em",
            marginBottom: "32px",
          }}
        >
          Promptly
        </Link>

        {/* Clerk card wrapper */}
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-mid)",
            borderRadius: "20px",
            padding: "40px",
            boxShadow: "0 0 60px rgba(124,92,252,0.1), 0 32px 64px rgba(0,0,0,0.4)",
            width: "100%",
            maxWidth: "440px",
          }}
        >
          <SignUp
            appearance={{
              baseTheme: dark,
              variables: {
                colorPrimary: "#7C5CFC",
                colorBackground: "#111111",
                colorInputBackground: "#0A0A0A",
                colorInputText: "#F5F5F0",
                colorText: "#F5F5F0",
                colorTextSecondary: "#888888",
                colorNeutral: "#888888",
                borderRadius: "10px",
                fontFamily: "var(--font-sans)",
              },
              elements: {
                card: { background: "transparent", boxShadow: "none", border: "none", padding: 0 },
                headerTitle: { fontFamily: "var(--font-display)", fontSize: "26px", color: "#F5F5F0" },
                headerSubtitle: { color: "#888888", fontSize: "14px" },
                formButtonPrimary: {
                  fontFamily: "var(--font-sans)",
                  fontWeight: 600,
                  letterSpacing: "0.03em",
                  background: "linear-gradient(135deg, #7C5CFC, #6D28D9)",
                  boxShadow: "0 4px 16px rgba(124,92,252,0.4)",
                },
                footerActionLink: { color: "#7C5CFC" },
                socialButtonsBlockButton: {
                  border: "1px solid #1E1E1E",
                  background: "#0A0A0A",
                  color: "#F5F5F0",
                },
                dividerLine: { background: "#1E1E1E" },
                dividerText: { color: "#666666" },
              },
            }}
            path="/sign-up"
            fallbackRedirectUrl="/dashboard"
          />
        </div>

        {/* Back link */}
        <Link
          href="/"
          className="link-hover"
          style={{
            marginTop: "24px",
            fontFamily: "var(--font-sans)",
            fontSize: "13px",
            textDecoration: "none",
            transition: "color var(--transition-fast)",
          }}
        >
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
