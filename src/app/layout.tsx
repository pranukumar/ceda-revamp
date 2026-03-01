import "./globals.css";
import type { Metadata } from "next";
import TopGovBar from "@/components/layout/TopGovBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: {
    default: SITE.title,
    template: `%s | ${SITE.title}`,
  },
  description: `${SITE.title} — ${SITE.tagline}`,
  metadataBase: new URL("https://ceda.gov.in"), // later change to your deployed domain
  openGraph: {
    type: "website",
    title: SITE.title,
    description: `${SITE.title} — ${SITE.tagline}`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <TopGovBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}