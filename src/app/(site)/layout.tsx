import type { Metadata } from "next";
import type { ReactNode } from "react";
import { fonts } from "./assets/fonts";
import favicon from "./assets/images/favicon.png";
import "./assets/styles/theme.css";

export const metadata: Metadata = {
  title: "Sygix",
  icons: { icon: favicon.src },
};

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      data-world="0"
      className={`${fonts} bg-background font-sans text-base text-foreground`}
    >
      <body>{children}</body>
    </html>
  );
}
