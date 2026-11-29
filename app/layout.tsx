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

// Inter with its optical-size axis: text cuts at body sizes, display cuts at
// headline sizes (font-optical-sizing: auto in globals.css).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
});

// Fraunces is used for the "mazi." wordmark only.
const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600"],
});

export const metadata: Metadata = {
  title: "Mazi — Closer to the people who matter",
  description:
    "Catch up with your friends and family in five minutes, then get back to your life. A private social network with no ads, your data never shared or sold, and small communities.",
};

export const viewport: Viewport = {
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
