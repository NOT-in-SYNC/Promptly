import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Instrument_Serif, Inter } from "next/font/google";
import { CursorGlow } from "@/components/CursorGlow";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const geist = Inter({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Promptly — Your prompts, perfected.",
  description:
    "Rate, analyze, and enhance any AI prompt instantly. Get dramatically better outputs from ChatGPT, Claude, and every LLM.",
  keywords: ["prompt engineering", "AI prompts", "prompt optimizer", "ChatGPT prompts"],
  openGraph: {
    title: "Promptly — Your prompts, perfected.",
    description: "Rate, analyze, and enhance any AI prompt instantly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`${instrumentSerif.variable} ${geist.variable}`}
          style={{ fontFamily: "var(--font-geist), system-ui, sans-serif" }}
        >
          <CursorGlow />
          <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            {children}
          </div>
        </body>
      </html>
    </ClerkProvider>
  );
}
