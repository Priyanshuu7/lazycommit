"use client";

import { GitBranch } from "./icons";

export function Header() {
  return (
    <header
      style={{
        borderBottom: "1px solid var(--bg-border)",
        background: "rgba(9,9,11,0.8)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 16px rgba(124,58,237,0.4)",
            }}
          >
            <GitBranch size={16} color="#fff" />
          </div>
          <div>
            <span
              style={{
                fontWeight: 700,
                fontSize: "16px",
                letterSpacing: "-0.02em",
                color: "var(--text-primary)",
              }}
            >
              lazy
              <span
                style={{
                  background: "linear-gradient(90deg, #8b5cf6, #6366f1)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                commit
              </span>
            </span>
          </div>
        </div>

        {/* Tagline */}
        <p
          style={{
            fontSize: "13px",
            color: "var(--text-muted)",
            letterSpacing: "0.01em",
          }}
        >
          diff → commit message in seconds
        </p>
      </div>
    </header>
  );
}
