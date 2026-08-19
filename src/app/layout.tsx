import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LaunchFlow AI | Turn ideas into shipped products",
  description: "LaunchFlow AI transforms product ideas into clear requirements, actionable tasks, and execution roadmaps.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-[#070A12] text-slate-300 antialiased selection:bg-indigo-500/30 flex flex-col bg-noise`}>
        {children}
      </body>
    </html>
  );
}
