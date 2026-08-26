"use client";

import { CSSProperties } from "react";

type Format = "conventional" | "raw" | "emoji";

interface FormatSelectorProps {
  value: Format;
  onChange: (f: Format) => void;
}

const formats: { id: Format; label: string; example: string }[] = [
  { id: "conventional", label: "Conventional", example: "feat(auth): add login" },
  { id: "raw",          label: "Raw",          example: "Add login page"       },
  { id: "emoji",        label: "Emoji",        example: "✨ Add login page"    },
];

export function FormatSelector({ value, onChange }: FormatSelectorProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Commit message format"
      style={{
        display: "flex",
        gap: "6px",
        padding: "4px",
        background: "var(--bg-elevated)",
        borderRadius: "10px",
        border: "1px solid var(--bg-border)",
      }}
    >
      {formats.map((f) => {
        const active = value === f.id;
        return (
          <button
            key={f.id}
            id={`format-${f.id}`}
            role="radio"
            aria-checked={active}
            onClick={() => onChange(f.id)}
            title={f.example}
            style={
              {
                "--btn-bg": active ? "var(--accent)" : "transparent",
                "--btn-color": active ? "#fff" : "var(--text-secondary)",
                "--btn-shadow": active
                  ? "0 0 12px rgba(124,58,237,0.35)"
                  : "none",
                padding: "6px 14px",
                borderRadius: "7px",
                border: "none",
                background: "var(--btn-bg)",
                color: "var(--btn-color)",
                boxShadow: "var(--btn-shadow)",
                fontSize: "13px",
                fontWeight: active ? 600 : 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
                fontFamily: "inherit",
              } as CSSProperties
            }
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}
