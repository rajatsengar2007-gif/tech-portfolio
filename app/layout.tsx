import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource/ibm-plex-mono/400.css";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const title = `${portfolio.name} | Tech Portfolio`;
export const metadata: Metadata = {
  title,
  description: portfolio.description,
  ...(portfolio.siteUrl ? { metadataBase: new URL(portfolio.siteUrl), alternates: { canonical: "/" } } : {}),
  openGraph: { title, description: portfolio.description, type: "website" },
  twitter: { card: "summary", title, description: portfolio.description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
