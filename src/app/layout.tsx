import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Fraunces,
  Inter,
  Spline_Sans_Mono,
} from "next/font/google";
import { Toaster } from "sonner";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ContactModalProvider } from "@/components/ContactModal";
import { ResumeModalProvider } from "@/components/ResumeModal";
import { CustomCursor } from "@/components/CustomCursor";
import { Suspense } from "react";
import { Preloader } from "@/components/Preloader";
import { PageTransition } from "@/components/PageTransition";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: "variable",
});

const splineMono = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-spline-mono",
  weight: ["400", "500", "600"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://ankushshaw.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${PROFILE.fullName} — Full-Stack Developer & Creative Engineer`,
  description: PROFILE.heroSubtitle,
  openGraph: {
    title: `${PROFILE.fullName} — Full-Stack Developer & Creative Engineer`,
    description: PROFILE.heroSubtitle,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.fullName} — Full-Stack Developer`,
    description: PROFILE.heroSubtitle,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bricolage.variable} ${fraunces.variable} ${inter.variable} ${splineMono.variable}`}
    >
      <body className="paper-grain antialiased bg-paper text-ink overflow-x-clip">
        <SmoothScroll>
          <ContactModalProvider>
            <ResumeModalProvider>
              <Preloader />
              <CustomCursor />
              <Suspense fallback={null}>
                <PageTransition />
              </Suspense>
              {children}
            </ResumeModalProvider>
          </ContactModalProvider>
        </SmoothScroll>
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: "var(--ink)",
              color: "var(--paper)",
              border: "1px solid rgba(244,241,235,0.16)",
              borderRadius: "999px",
              fontSize: "12px",
              fontFamily: "var(--font-spline-mono)",
              padding: "10px 18px",
            },
          }}
        />
      </body>
    </html>
  );
}
