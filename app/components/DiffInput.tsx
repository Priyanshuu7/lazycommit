"use client";

interface DiffInputProps {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}

const PLACEHOLDER = `Paste your git diff here…

Example:
diff --git a/src/auth/google.ts b/src/auth/google.ts
index 3a1b2c..9f4d8e 100644
--- a/src/auth/google.ts
+++ b/src/auth/google.ts
@@ -1,5 +1,18 @@
+import { OAuth2Client } from 'google-auth-library';
+
+const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
+
+export async function verifyGoogleToken(token: string) {
+  const ticket = await client.verifyIdToken({
+    idToken: token,
+    audience: process.env.GOOGLE_CLIENT_ID,
+  });
+  return ticket.getPayload();
+}`;

export function DiffInput({ value, onChange, disabled }: DiffInputProps) {
  const bytes = new Blob([value]).size;
  const kb = (bytes / 1024).toFixed(1);
  const lineCount = value ? value.split("\n").length : 0;
  const isOversized = bytes > 50_000; // 50 KB limit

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
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: value ? "var(--diff-add-text)" : "var(--text-muted)",
              transition: "background 0.3s",
              boxShadow: value ? "0 0 6px rgba(74,222,128,0.5)" : "none",
            }}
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
            git diff
          </span>
        </div>

        {value && (
          <div style={{ display: "flex", gap: "10px" }}>
            <span
              style={{
                fontSize: "11px",
                color: isOversized ? "var(--error)" : "var(--text-muted)",
                transition: "color 0.2s",
              }}
            >
              {lineCount} lines · {kb} KB
              {isOversized && " · too large"}
            </span>
            <button
              onClick={() => onChange("")}
              style={{
                fontSize: "11px",
                color: "var(--text-muted)",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
                fontFamily: "inherit",
              }}
            >
              clear
            </button>
          </div>
        )}
      </div>

      {/* Textarea */}
      <div style={{ position: "relative", flex: 1 }}>
        <textarea
          id="diff-input"
          aria-label="Git diff input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={PLACEHOLDER}
          disabled={disabled}
          spellCheck={false}
          style={{
            width: "100%",
            height: "100%",
            minHeight: "300px",
            resize: "none",
            background: "var(--bg-surface)",
            border: `1px solid ${isOversized ? "var(--error)" : value ? "var(--bg-border)" : "var(--bg-border-subtle)"}`,
            borderRadius: "12px",
            padding: "16px",
            color: "var(--text-primary)",
            fontFamily: "var(--font-mono), 'Fira Code', monospace",
            fontSize: "13px",
            lineHeight: "1.7",
            outline: "none",
            transition: "border-color 0.2s, box-shadow 0.2s",
            caretColor: "var(--accent-bright)",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "var(--accent)";
            e.currentTarget.style.boxShadow =
              "0 0 0 3px var(--accent-glow)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = isOversized
              ? "var(--error)"
              : value
              ? "var(--bg-border)"
              : "var(--bg-border-subtle)";
            e.currentTarget.style.boxShadow = "none";
          }}
        />
      </div>
    </div>
  );
}
