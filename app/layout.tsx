import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BUILDRIQ — Build What You Imagine",
  description: "AI-powered digital creation, practical education and product development. Turn ideas into useful digital products with BUILDRIQ.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}