"use client";

import { useState } from "react";
import { Header } from "./components/Header";
import { DiffInput } from "./components/DiffInput";
import { OutputPanel } from "./components/OutputPanel";
import { FormatSelector } from "./components/FormatSelector";
import { Sparkles } from "./components/icons";

type Format = "conventional" | "raw" | "emoji";

export default function Home() {
  const [diff, setDiff] = useState("");
  const [format, setFormat] = useState<Format>("conventional");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    if (!diff.trim()) return;

    setIsLoading(true);
    setError(null);
    setMessage("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ diff, format }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? `Request failed (${res.status})`);
      }

      // Handle streaming
      const reader = res.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setMessage(accumulated);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  const diffBytes = new Blob([diff]).size;
  const isOversized = diffBytes > 50_000;
  const canGenerate = diff.trim().length > 0 && !isOversized && !isLoading;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />

      <main
        style={{
          flex: 1,
          maxWidth: "1280px",
          width: "100%",
          margin: "0 auto",
          padding: "32px 24px 48px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        {/* Toolbar row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                margin: 0,
                color: "var(--text-primary)",
              }}
            >
              Generate a commit message
            </h1>
            <p
              style={{
                fontSize: "13px",
                color: "var(--text-muted)",
                margin: "4px 0 0",
              }}
            >
              Paste your <code style={{ color: "var(--accent-bright)", fontFamily: "var(--font-mono)" }}>git diff</code> on the left, pick a style, hit generate.
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <FormatSelector value={format} onChange={setFormat} />

            <button
              id="generate-button"
              onClick={handleGenerate}
              disabled={!canGenerate}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "9px 20px",
                borderRadius: "10px",
                border: "none",
                background: canGenerate
                  ? "linear-gradient(135deg, #7c3aed, #4f46e5)"
                  : "var(--bg-elevated)",
                color: canGenerate ? "#fff" : "var(--text-muted)",
                fontSize: "14px",
                fontWeight: 600,
                cursor: canGenerate ? "pointer" : "not-allowed",
                boxShadow: canGenerate
                  ? "0 0 20px rgba(124,58,237,0.35), 0 4px 12px rgba(0,0,0,0.3)"
                  : "none",
                transition: "all 0.2s ease",
                fontFamily: "inherit",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                if (!canGenerate) return;
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow =
                  "0 0 28px rgba(124,58,237,0.5), 0 6px 16px rgba(0,0,0,0.35)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = canGenerate
                  ? "0 0 20px rgba(124,58,237,0.35), 0 4px 12px rgba(0,0,0,0.3)"
                  : "none";
              }}
            >
              <Sparkles size={15} />
              {isLoading ? "Generating…" : "Generate"}
            </button>
          </div>
        </div>

        {/* Two-panel layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
            flex: 1,
            minHeight: "500px",
          }}
          className="panels-grid"
        >
          {/* Left — diff input */}
          <div
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--bg-border)",
              borderRadius: "16px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <DiffInput value={diff} onChange={setDiff} disabled={isLoading} />
          </div>

          {/* Right — output */}
          <div
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--bg-border)",
              borderRadius: "16px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <OutputPanel message={message} isLoading={isLoading} error={error} />
          </div>
        </div>

        {/* Responsive: collapse to single column on narrow viewports */}
        <style>{`
          @media (max-width: 768px) {
            .panels-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </main>

      <footer
        style={{
          borderTop: "1px solid var(--bg-border)",
          padding: "16px 24px",
          textAlign: "center",
          fontSize: "12px",
          color: "var(--text-muted)",
        }}
      >
        Built with Gemini AI · <a
          href="https://github.com/Priyanshuu7/lazycommit"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--accent-bright)", textDecoration: "none" }}
        >
          GitHub
        </a>
      </footer>
    </div>
  );
}