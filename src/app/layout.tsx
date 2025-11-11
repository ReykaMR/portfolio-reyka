import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Reyka Mochammad Raihan - Portfolio",
  description: "Frontend Web Developer",
  keywords: [
    "frontend developer",
    "web developer",
    "React",
    "Next.js",
    "TypeScript",
    "portfolio",
  ],
  authors: [{ name: "Reyka Mochammad Raihan" }],
  creator: "Reyka Mochammad Raihan",
  publisher: "Reyka Mochammad Raihan",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
