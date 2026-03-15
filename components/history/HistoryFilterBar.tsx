"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

interface HistoryFilterBarProps {
  categories: string[];
  activeCategory: string;
  activeSort: string;
}

export function HistoryFilterBar({
  categories,
  activeCategory,
  activeSort,
}: HistoryFilterBarProps) {
  const router = useRouter();

  const handleSort = (value: string) => {
    router.push(`/history?category=${activeCategory}&sort=${value}`);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "16px",
        marginBottom: "32px",
        flexWrap: "wrap",
      }}
    >
      {/* Category pills */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        {categories.map((cat) => {
          const active = cat === activeCategory;
          return (
            <Link
              key={cat}
              href={`/history?category=${cat}&sort=${activeSort}`}
              style={{
                display: "inline-block",
                padding: "6px 16px",
                borderRadius: "20px",
                border: "1px solid",
                borderColor: active ? "var(--accent)" : "var(--border-mid)",
                background: active ? "rgba(124,92,252,0.12)" : "transparent",
                color: active ? "var(--accent)" : "var(--text-muted)",
                fontFamily: "var(--font-sans)",
                fontSize: "12px",
                letterSpacing: "0.04em",
                textTransform: "capitalize",
                textDecoration: "none",
                transition: "all var(--transition-fast)",
              }}
            >
              {cat}
            </Link>
          );
        })}
      </div>

      {/* Sort dropdown */}
      <select
        defaultValue={activeSort}
        onChange={(e) => handleSort(e.target.value)}
        className="sort-select"
      >
        <option value="latest">Latest first</option>
        <option value="highest">Highest score</option>
        <option value="lowest">Lowest score</option>
      </select>
    </div>
  );
}
