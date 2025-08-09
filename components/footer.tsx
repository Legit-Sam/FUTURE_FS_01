import { siteConfig } from "@/config/site"

export function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="container mx-auto px-4 py-8 text-sm text-muted-foreground">
        <p className="mb-1">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
        <p className="max-w-3xl">
          Built with Next.js App Router and Server Components for performance, accessibility, and SEO best practices.{" "}
          This portfolio is optimized for fast loads and mobile devices. [^2]
        </p>
      </div>
    </footer>
  )
}
