import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider, themeScript } from "@/components/ui/theme";
import { ToastProvider } from "@/components/ui/toast";
import { UIProviders } from "@/components/providers/ui-providers";
import { CookieNotice } from "@/components/legal/cookie-notice";
import { ConvexClientProvider } from "@/components/providers/convex-client-provider";
import { PrivateAnalytics } from "@/components/providers/analytics";
import { getToken } from "@/lib/auth-server";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

// Inter with its optical-size axis: text cuts at body sizes, display cuts at
// headline sizes (font-optical-sizing: auto in globals.css).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
});

// Fraunces: the "mazi." wordmark, plus the few "human moments" (greeting, day
// headings, end of feed; `.moment` in globals.css). Variable, with the SOFT
// axis so those moments can use its rounder cut.
const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

// Canonical links are set per public page, not here: a root canonical would be
// inherited by every page and point them all at "/".
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6ef" },
    { media: "(prefers-color-scheme: dark)", color: "#14110d" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Seeds the Convex client with the session's JWT so the first render is
  // already authenticated (no signed-out flash).
  const token = await getToken();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} ${fraunces.variable} font-sans antialiased`}>
        <ConvexClientProvider initialToken={token}>
          <ThemeProvider>
            <UIProviders>
              <ToastProvider>
                {children}
                <CookieNotice />
              </ToastProvider>
            </UIProviders>
          </ThemeProvider>
        </ConvexClientProvider>
        <PrivateAnalytics />
      </body>
    </html>
  );
}
