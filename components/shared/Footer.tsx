export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "40px 24px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          maxWidth: "320px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
        }}
      >
        {/* Logo mark */}
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "18px",
            color: "rgba(245,245,240,0.2)",
            letterSpacing: "-0.01em",
          }}
        >
          Promptly
        </span>

        {/* Links — use CSS class for hover, no JS events */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {["Terms", "Privacy", "Contact"].map((label) => (
            <a key={label} href="#" className="footer-link">
              {label}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "11px",
            color: "rgba(100,100,100,0.5)",
            letterSpacing: "0.04em",
          }}
        >
          © {year} Promptly. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
