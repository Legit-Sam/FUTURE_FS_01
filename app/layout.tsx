import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/footer"
import { siteConfig } from "@/config/site"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.example.com"),
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description:
    "Modern, accessible, and performant portfolio of Emmanuel Clinton — Full-Stack Developer & AI Innovator.",
  keywords: [
    "Emmanuel Clinton",
    "Full-Stack Developer",
    "AI",
    "Next.js",
    "React",
    "TypeScript",
    "Nigeria",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: "Explore projects in AI, full-stack web development, and more by Emmanuel Clinton.",
    url: "https://your-domain.example.com",
    siteName: siteConfig.name,
    images: [
      {
        url: "/portfolio-opengraph-banner.png",
        width: 1200,
        height: 630,
        alt: "Portfolio Open Graph Banner",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: "Explore projects in AI, full-stack web development, and more by Emmanuel Clinton.",
    images: ["/twitter-card-banner.png"],
  },
    generator: 'v0.dev'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 rounded bg-foreground px-3 py-2 text-background"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" className="min-h-screen bg-white">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
