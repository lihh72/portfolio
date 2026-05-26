import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "M. Falih Hilmy — AI Engineer & Full-Stack Developer",
  description:
    "Portfolio of M. Falih Hilmy — Information Technology student specializing in Artificial Intelligence, Generative AI, and Full-Stack Web Development.",
  keywords: [
    "Falih Hilmy",
    "AI Engineer",
    "Full-Stack Developer",
    "Generative AI",
    "Portfolio",
    "Politeknik Negeri Batam",
  ],
  authors: [{ name: "M. Falih Hilmy" }],
  openGraph: {
    title: "M. Falih Hilmy — AI Engineer & Full-Stack Developer",
    description:
      "Information Technology student specializing in AI with a focus on Generative AI and intelligent backend workflows.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
