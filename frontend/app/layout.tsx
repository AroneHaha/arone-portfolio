import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { site } from "@/data/site";
import { PageLoader } from "@/components/PageLoader";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // "dark" makes HeroUI use its dark palette for any variable we don't map in tokens.css.
    // suppressHydrationWarning: the loader script below adds data-loading to <html> before React hydrates.
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable} dark`} data-theme="dark" suppressHydrationWarning>
      <head>
        {/* Runs before first paint so the page starts hidden behind the loader. If the app never
            starts (JS blocked or broken), the timeout shows the page anyway. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.setAttribute('data-loading','');setTimeout(function(){document.documentElement.removeAttribute('data-loading')},8000);",
          }}
        />
      </head>
      <body>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
