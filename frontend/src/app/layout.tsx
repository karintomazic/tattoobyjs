import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  // Subpages set only their own name, e.g. "Portfolio", and this
  // template turns it into "Portfolio | Tattoo studio by JS"
  title: {
    default: "Tattoo studio by JS",
    template: "%s | Tattoo studio by JS",
  },
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
  description: "Jernej Sirc s.p.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sl">
      <body className="antialiased pt-[160px] scroll-smooth">{children}</body>
    </html>
  );
}
