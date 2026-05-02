import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Section 174 Tax Deduction Tracker",
  description: "Automatically categorize and track software development expenses for Section 174 tax compliance."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9a9b34ea-3d4c-4020-827f-9d5dedd8b391"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
