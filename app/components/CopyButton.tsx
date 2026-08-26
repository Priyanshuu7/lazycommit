"use client";

import { useState } from "react";
import { Copy, Check } from "./icons";

interface CopyButtonProps {
  text: string;
}

export function CopyButton({ text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      id="copy-commit-message"
      onClick={handleCopy}
      disabled={!text}
      title={copied ? "Copied!" : "Copy to clipboard"}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        padding: "7px 14px",
        borderRadius: "8px",
        border: copied
          ? "1px solid rgba(34,197,94,0.4)"
          : "1px solid var(--bg-border)",
        background: copied ? "rgba(34,197,94,0.1)" : "var(--bg-elevated)",
        color: copied ? "var(--success)" : "var(--text-secondary)",
        fontSize: "13px",
        fontWeight: 500,
        cursor: text ? "pointer" : "not-allowed",
        opacity: text ? 1 : 0.4,
        transition: "all 0.2s ease",
        fontFamily: "inherit",
        whiteSpace: "nowrap",
      }}
    >
      {copied ? (
        <Check size={14} color="var(--success)" />
      ) : (
        <Copy size={14} />
      )}
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}
