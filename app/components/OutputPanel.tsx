"use client";

import { CopyButton } from "./CopyButton";
import { Sparkles } from "./icons";

interface OutputPanelProps {
  message: string;
  isLoading: boolean;
  error: string | null;
}

function SkeletonLines() {
  const widths = ["75%", "55%", "65%", "40%"];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "4px 0" }}>
      {widths.map((w, i) => (
        <div
          key={i}
          className="skeleton"
          style={{
            height: "14px",
            width: w,
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
    </div>
  );
}

export function OutputPanel({ message, isLoading, error }: OutputPanelProps) {
  const isEmpty = !message && !isLoading && !error;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        gap: "10px",
      }}
    >
      {/* Panel header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Sparkles
            size={14}
            color={isLoading ? "var(--accent-bright)" : "var(--text-muted)"}
          />
          <span
            style={{
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
            }}
          >
            commit message
          </span>
          {isLoading && (
            <span
              style={{
                fontSize: "11px",
                color: "var(--accent-bright)",
                animation: "pulse 1.5s ease infinite",
              }}
            >
              generating…
            </span>
          )}
        </div>

        <CopyButton text={message} />
      </div>

      {/* Output area */}
      <div
        style={{
          flex: 1,
          minHeight: "300px",
          background: "var(--bg-surface)",
          border: `1px solid ${error ? "rgba(239,68,68,0.3)" : "var(--bg-border-subtle)"}`,
          borderRadius: "12px",
          padding: "16px",
          position: "relative",
          overflow: "hidden",
          transition: "border-color 0.2s",
        }}
      >
        {/* Empty state */}
        {isEmpty && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              color: "var(--text-muted)",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "var(--accent-subtle)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Sparkles size={22} color="var(--accent-bright)" />
            </div>
            <p style={{ fontSize: "14px", textAlign: "center", maxWidth: "220px", lineHeight: 1.5 }}>
              Your AI-generated commit message will appear here
            </p>
          </div>
        )}

        {/* Skeleton */}
        {isLoading && !message && <SkeletonLines />}

        {/* Error */}
        {error && (
          <div
            className="animate-fade-in"
            style={{
              padding: "12px 14px",
              borderRadius: "8px",
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.2)",
              color: "var(--error)",
              fontSize: "13px",
              lineHeight: 1.6,
            }}
          >
            ⚠ {error}
          </div>
        )}

        {/* Message */}
        {message && (
          <pre
            className="animate-fade-in"
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "14px",
              lineHeight: "1.8",
              color: "var(--text-primary)",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              margin: 0,
            }}
          >
            {message}
          </pre>
        )}
      </div>
    </div>
  );
}
