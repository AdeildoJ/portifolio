import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { person, siteUrl } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${person.name} — Portfólio profissional`,
    template: `%s — ${person.name}`,
  },
  description: `${person.title}. Sistemas modernos, UX estratégica e produtos digitais com visão de produto.`,
  keywords: [
    "Adeildo Junior",
    "Alastor",
    "Full Stack",
    "Product Designer",
    "React",
    "Next.js",
    "React Native",
    "Firebase",
    "UX",
    "Scrum",
  ],
  authors: [{ name: person.name }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: `${person.name} — Portfólio`,
    title: `${person.name} — ${person.title}`,
    description: person.tagline,
    images: [{ url: "/foto-perfil-frontal.png", width: 1200, height: 1200, alt: person.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} — ${person.title}`,
    description: person.tagline,
    images: ["/foto-perfil-frontal.png"],
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
