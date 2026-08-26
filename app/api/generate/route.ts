import { GoogleGenAI } from "@google/genai";
import { NextRequest } from "next/server";

const MAX_DIFF_BYTES = 50_000; // 50 KB

type Format = "conventional" | "raw" | "emoji";

function buildPrompt(diff: string, format: Format): { system: string; user: string } {
  const formatInstructions: Record<Format, string> = {
    conventional: `Output a Conventional Commits message:
- First line: <type>(<scope>): <short description>  (max 72 chars)
- Types: feat, fix, docs, style, refactor, perf, test, chore, ci, build
- Then a blank line
- Then a concise body explaining WHAT changed and WHY (optional but preferred)
- Example: feat(auth): add Google OAuth login

Support multi-scope if needed: feat(auth, api): ...`,

    raw: `Output a plain, natural-language commit message:
- First line: imperative verb + what changed (max 72 chars)
- No prefixes or tags
- Optional body with context
- Example: Add Google OAuth login support`,

    emoji: `Output a commit message with a leading emoji:
- First line: <emoji> <short description>  (max 72 chars)
- Choose the most fitting emoji (✨ feature, 🐛 bug, 📝 docs, ♻️ refactor, 🚀 perf, ✅ test, 🔧 chore, 💄 style)
- Optional body
- Example: ✨ Add Google OAuth login`,
  };

  return {
    system: `You are an expert software engineer who writes concise, accurate git commit messages.
Analyse the provided git diff carefully and produce a high-quality commit message.
Rules:
- Read ALL changed files and understand the intent of the change
- Never start with "This commit..." or "I..."
- Keep the subject line under 72 characters
- If the diff changes multiple logical things, mention the most important one in the subject and list others briefly in the body
- Do NOT include the raw diff in your output
- Output ONLY the commit message, nothing else`,
    user: `${formatInstructions[format]}

Git diff:
\`\`\`
${diff}
\`\`\`

Write the commit message now:`,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { diff, format = "conventional" } = body as {
      diff: string;
      format: Format;
    };

    // ── Validation ──────────────────────────────────────────
    if (!diff || typeof diff !== "string") {
      return Response.json({ error: "No diff provided" }, { status: 400 });
    }

    const trimmed = diff.trim();
    if (trimmed.length === 0) {
      return Response.json(
        { error: "Diff is empty or whitespace-only" },
        { status: 400 }
      );
    }

    const bytes = new Blob([trimmed]).size;
    if (bytes > MAX_DIFF_BYTES) {
      return Response.json(
        {
          error: `Diff too large (${(bytes / 1024).toFixed(1)} KB). Maximum is 50 KB. Try splitting it into smaller diffs.`,
        },
        { status: 413 }
      );
    }

    const validFormats: Format[] = ["conventional", "raw", "emoji"];
    if (!validFormats.includes(format)) {
      return Response.json({ error: "Invalid format" }, { status: 400 });
    }

    // ── Gemini call ─────────────────────────────────────────
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "Server misconfiguration: missing API key" },
        { status: 500 }
      );
    }

    const genai = new GoogleGenAI({ apiKey });
    const { system, user } = buildPrompt(trimmed, format);

    const stream = await genai.models.generateContentStream({
      model: "gemini-3.6-flash",
      contents: [{ role: "user", parts: [{ text: user }] }],
      config: {
        systemInstruction: system,
        temperature: 0.3,
        maxOutputTokens: 512,
      },
    });

    // ── Stream response back to client ──────────────────────
    const readable = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        for await (const chunk of stream) {
          const text = chunk.text;
          if (text) controller.enqueue(encoder.encode(text));
        }
        controller.close();
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        "X-Accel-Buffering": "no", // disable Nginx buffering on Vercel
        "Cache-Control": "no-cache",
      },
    });
  } catch (err) {
    console.error("[/api/generate]", err);
    return Response.json(
      { error: "Failed to generate commit message. Please try again." },
      { status: 500 }
    );
  }
}
