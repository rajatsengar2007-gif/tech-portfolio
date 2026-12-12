import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "@fontsource/ibm-plex-mono/400.css";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
});
const barlow = localFont({
  src: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2",
  variable: "--font-barlow",
  weight: "800",
});
const spaceGrotesk = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
});

const title = `${portfolio.name} | Tech Portfolio`;
export const metadata: Metadata = {
  title,
  description: portfolio.description,
  ...(portfolio.siteUrl ? { metadataBase: new URL(portfolio.siteUrl), alternates: { canonical: "/" } } : {}),
  openGraph: { title, description: portfolio.description, type: "website" },
  twitter: { card: "summary", title, description: portfolio.description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${barlow.variable} ${spaceGrotesk.variable}`}>
      <body>
        <Script id="restore-home-opening" strategy="beforeInteractive">{`
          (() => {
            const onHomepage = () => location.pathname === "/" && !location.hash;
            const embedded = window.self !== window.top;
            const restart = () => {
              if (onHomepage()) scrollTo(0, 0);
            };
            if (embedded) {
              // Defer until the browser has applied this history entry's saved scroll.
              const afterHistory = () => {
                if (onHomepage()) setTimeout(restart, 0);
              };
              addEventListener("popstate", afterHistory);
              addEventListener("hashchange", afterHistory);
              addEventListener("pageshow", (event) => {
                if (event.persisted) afterHistory();
              });
            }
            const navigation = performance.getEntriesByType("navigation")[0];
            if (!onHomepage() ||
                (navigation?.type !== "reload" && !(embedded && navigation?.type === "back_forward"))) return;
            const previous = history.scrollRestoration;
            history.scrollRestoration = "manual";
            const finish = () => {
              restart();
              requestAnimationFrame(() => {
                restart();
                history.scrollRestoration = previous;
              });
            };
            restart();
            if (document.readyState === "complete") finish();
            else addEventListener("pageshow", finish, { once: true });
          })();
        `}</Script>
        {children}
      </body>
    </html>
  );
}
