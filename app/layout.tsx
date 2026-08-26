import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LazyCommit — Git diff to commit message in seconds",
  description:
    "Paste your git diff, pick a format, and get a perfect commit message instantly. Powered by Gemini AI.",
  keywords: ["git", "commit", "AI", "developer tools", "gemini"],
  openGraph: {
    title: "LazyCommit — Git diff to commit message in seconds",
    description:
      "Paste your git diff, pick a format, and get a perfect commit message instantly.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
