import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { BackToTop } from "@/components/common/BackToTop";
import { Analytics } from "@/components/analytics/Analytics";
import { company } from "@/data/site-content";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
// Montserrat is the display font already used by the live site's hero slider.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: company.siteTitle,
    template: `%s | ${company.name}`,
  },
  description:
    "JB Brothers, Ahmedabad (est. 1945): manufacturer of steam sterilizers, ETO sterilizers, MBR fumigation machines, blenders, dryers and food processing machinery.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: company.name,
    locale: "en_IN",
    url: "/",
    images: [{ url: "/og/jb-brothers-og.jpg", width: 1200, height: 630, alt: "JB Brothers semi continuous steam sterilizer" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#110e2b",
};

/**
 * Runs before first paint: marks JS as available (so scroll-reveal elements may
 * start hidden) and flags reduced-motion users (so they never are).
 */
const motionBootstrap = `(function(){var d=document.documentElement;d.classList.add('js');if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('reduce-motion');})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootstrap }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[100] inline-flex items-center gap-2 rounded-btn font-display text-sm font-bold tracking-wide text-indigo-900 shadow-[0_10px_30px_-8px_rgb(0_0_0/0.45)] transition-colors duration-200 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:bg-white focus:px-9 focus:py-3 focus-visible:bg-cyan-700 focus-visible:text-white"
        >
          Skip to content
        </a>
        <a
          href="#site-footer"
          className="sr-only z-[100] inline-flex items-center gap-2 rounded-btn font-display text-sm font-bold tracking-wide text-indigo-900 shadow-[0_10px_30px_-8px_rgb(0_0_0/0.45)] transition-colors duration-200 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:bg-white focus:px-9 focus:py-3 focus-visible:bg-cyan-700 focus-visible:text-white"
        >
          Skip to footer
        </a>
        <SmoothScroll>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
