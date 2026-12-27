import type { Metadata } from "next";
import type { ReactNode } from "react";
import { fonts } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sygix",
};

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" data-world="0" className={fonts}>
      <body className="bg-background font-sans text-foreground">{children}</body>
    </html>
  );
}
