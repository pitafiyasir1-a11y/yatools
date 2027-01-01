import type { Metadata } from "next";
import { DM_Sans, DM_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import UsageBeacon from "@/components/UsageBeacon";
import "./globals.css";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/lib/site";

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700", "800"],
});
const mono = DM_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Free Online Tools for Screenshots, Audio, Documents & Developers`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  verification: {
    other: {
      "msvalidate.01": "1CD5AB7A08509D9C488BFDA1407522A2",
    },
  },
  openGraph: {
    title: `${SITE.name} — Free Online Tools`,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
    images: [
      {
        url: "https://yatools.vegevista.pk/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE.name} — Free Online Tools`,
      },
    ],
  },
  icons: {
    icon: [{ url: "/logo-icon.png", type: "image/png" }],
    shortcut: [{ url: "/logo-icon.png", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Free Online Tools`,
    description: SITE.description,
    images: ["https://yatools.vegevista.pk/og-image.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        {/* Machine-readable site summary for AI assistants / LLM crawlers */}
        <link rel="alternate" type="text/plain" title="YATools llms.txt" href="/llms.txt" />
        {/* Set theme before paint to avoid flash; default is dark; saved preference wins. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('yatools-theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark')}catch(e){}})()`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://yatools.vegevista.pk/#organization","name":"YATools","alternateName":["Yasir Tools","Yasir Abbas Tools","YAtools","yasirabbastools"],"url":"https://yatools.vegevista.pk/","logo":"https://yatools.vegevista.pk/logo-icon.png","founder":{"@type":"Person","name":"Yasir Abbas","url":"https://www.linkedin.com/in/yasirabbas-digital/"},"sameAs":["https://x.com/yasirabbas04","https://www.pinterest.com/yatools/","https://medium.com/@pitafiyasir1","https://dev.to/yatools","https://www.quora.com/profile/Yatools","https://www.reddit.com/user/yatools/","https://github.com/pitafiyasir1-a11y/yatools"]},{"@type":"WebSite","@id":"https://yatools.vegevista.pk/#website","name":"YATools","alternateName":"Yasir Abbas Tools","url":"https://yatools.vegevista.pk/","publisher":{"@id":"https://yatools.vegevista.pk/#organization"}}]}) }} />
        <style>{`.skip-link{position:absolute;left:-9999px;top:0;z-index:100;background:var(--red);color:#fff;font-weight:700;padding:10px 18px;border-radius:0 0 10px 0}.skip-link:focus{left:0}`}</style>
        {/* Google Analytics (GA4) — G-4NNFF8QWQ4. Lives in the root layout so it
            fires on every page: all tools, all current posts, and every future
            blog post automatically. No per-page setup needed. */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-4NNFF8QWQ4"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-4NNFF8QWQ4');
          `}
        </Script>
        {/* Microsoft Clarity — project yzqs2rjmhr. Session recordings + heatmaps.
            Lives in the root layout so it fires on every page automatically. */}
        <Script id="clarity-init" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "yzqs2rjmhr");
          `}
        </Script>
      </head>
      <body className={`${body.variable} ${mono.variable}`}>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <main id="main-content">{children}</main>
        <Footer />
        <UsageBeacon />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
