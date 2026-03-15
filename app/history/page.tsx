import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";
import { ArrowLeft, Sparkles } from "lucide-react";
import { HistoryFilterBar } from "@/components/history/HistoryFilterBar";

/* ── Relative time ─────────────────────────────── */
function relativeTime(dateStr: string) {
  const diff  = Date.now() - new Date(dateStr).getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days  = Math.floor(diff / 86400000);
  if (mins  < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days  < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

/* ── Score badge ───────────────────────────────── */
function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 71 ? "var(--score-high)" :
    score >= 41 ? "var(--score-mid)"  :
                  "var(--score-low)";
  return (
    <div
      style={{
        width: "44px",
        height: "44px",
        borderRadius: "50%",
        border: `2px solid ${color}40`,
        background: `${color}12`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        fontFamily: "var(--font-display)",
        fontSize: "16px",
        color,
        fontWeight: 700,
      }}
    >
      {score}
    </div>
  );
}

/* ── Category pill ─────────────────────────────── */
const CAT_COLORS: Record<string, string> = {
  coding:   "var(--cat-coding)",
  creative: "var(--cat-creative)",
  analysis: "var(--cat-analysis)",
  task:     "var(--cat-task)",
  writing:  "var(--cat-writing)",
  other:    "var(--cat-other)",
};

function CategoryPill({ category }: { category: string }) {
  const color = CAT_COLORS[category] ?? "var(--cat-other)";
  return (
    <span
      style={{
        display: "inline-block",
        padding: "3px 10px",
        borderRadius: "20px",
        border: `1px solid ${color}40`,
        background: `${color}12`,
        fontFamily: "var(--font-sans)",
        fontSize: "11px",
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        color,
      }}
    >
      {category}
    </span>
  );
}

/* ════════════════════════════════════════════════
   HISTORY PAGE — Server Component
   ════════════════════════════════════════════════ */
export default async function HistoryPage({
  searchParams,
}: {
  searchParams: { category?: string; sort?: string };
}) {
  const { userId } = await auth();

  let query = supabase
    .from("prompts")
    .select("*")
    .eq("user_id", userId!);

  if (searchParams.category && searchParams.category !== "all") {
    query = query.eq("category", searchParams.category);
  }

  const sort = searchParams.sort ?? "latest";
  if (sort === "highest")      query = query.order("score", { ascending: false });
  else if (sort === "lowest")  query = query.order("score", { ascending: true });
  else                         query = query.order("created_at", { ascending: false });

  const { data: prompts, error } = await query;

  const totalPrompts = prompts?.length ?? 0;
  const avgScore =
    totalPrompts > 0
      ? Math.round((prompts ?? []).reduce((s, p) => s + p.score, 0) / totalPrompts)
      : 0;

  const categories   = ["all", "coding", "writing", "analysis", "task", "creative", "other"];
  const activeCategory = searchParams.category ?? "all";
  const activeSort     = searchParams.sort ?? "latest";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "transparent",
        color: "var(--text-primary)",
        fontFamily: "var(--font-sans)",
        padding: "48px 32px",
        overflowY: "auto",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* ── Back link — CSS class, no JS events ── */}
        <Link href="/dashboard" className="back-link">
          <ArrowLeft size={16} />
          Dashboard
        </Link>

        {/* ── Page header ── */}
        <div style={{ marginBottom: "40px" }}>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 5vw, 52px)",
              color: "white",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              marginBottom: "12px",
            }}
          >
            Your History
          </h1>
          {totalPrompts > 0 && (
            <p style={{ fontSize: "15px", color: "var(--text-muted)" }}>
              {totalPrompts} prompt{totalPrompts !== 1 ? "s" : ""} enhanced
              {" · "}
              avg score:{" "}
              <span
                style={{
                  color:
                    avgScore >= 71 ? "var(--score-high)" :
                    avgScore >= 41 ? "var(--score-mid)"  :
                                     "var(--score-low)",
                  fontWeight: 600,
                }}
              >
                {avgScore}
              </span>
            </p>
          )}
        </div>

        {/* ── Filter + Sort — client component ── */}
        <HistoryFilterBar
          categories={categories}
          activeCategory={activeCategory}
          activeSort={activeSort}
        />

        {/* ── Empty state ── */}
        {(!prompts || prompts.length === 0) && (
          <div
            style={{
              textAlign: "center",
              padding: "80px 40px",
              border: "1px solid var(--border-mid)",
              borderRadius: "16px",
              background: "var(--bg-card)",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "rgba(124,92,252,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
                color: "var(--accent)",
              }}
            >
              <Sparkles size={24} />
            </div>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "24px",
                color: "var(--text-primary)",
                marginBottom: "12px",
              }}
            >
              No prompts yet
            </p>
            <p style={{ fontSize: "15px", color: "var(--text-muted)", marginBottom: "28px" }}>
              Enhance your first prompt to build your history.
            </p>
            <Link
              href="/dashboard"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 28px",
                borderRadius: "10px",
                background: "var(--accent)",
                color: "white",
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                fontWeight: 500,
                textDecoration: "none",
                boxShadow: "0 4px 20px rgba(124,92,252,0.35)",
              }}
            >
              Enhance your first prompt →
            </Link>
          </div>
        )}

        {/* ── Grid ── */}
        {prompts && prompts.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "16px",
            }}
          >
            {prompts.map((p) => (
              <div
                key={p.id}
                className="history-card"
                style={{
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                {/* Top: category + score */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                  <CategoryPill category={p.category} />
                  <ScoreBadge score={p.score} />
                </div>

                {/* Original prompt */}
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "14px",
                    color: "var(--text-muted)",
                    lineHeight: 1.6,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {p.original_prompt}
                </p>

                {/* Verdict */}
                {p.one_line_verdict && (
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "13px",
                      fontStyle: "italic",
                      color: "var(--text-secondary)",
                      lineHeight: 1.5,
                      paddingTop: "10px",
                      borderTop: "1px solid var(--border)",
                    }}
                  >
                    &ldquo;{p.one_line_verdict}&rdquo;
                  </p>
                )}

                {/* Date */}
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "12px",
                    color: "var(--text-dim)",
                    letterSpacing: "0.02em",
                    marginTop: "auto",
                  }}
                >
                  {relativeTime(p.created_at)}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* ── Error ── */}
        {error && (
          <div
            style={{
              padding: "16px",
              borderRadius: "10px",
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.2)",
              color: "#EF4444",
              fontFamily: "var(--font-sans)",
              fontSize: "13px",
              marginTop: "24px",
            }}
          >
            Failed to load history. Please refresh the page.
          </div>
        )}

      </div>
    </div>
  );
}
