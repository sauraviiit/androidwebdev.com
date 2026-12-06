import Link from "next/link";
import { NavDrawer } from "@/components/ui/NavDrawer";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070b14]/80 backdrop-blur-md">
      <div className="mx-auto flex h-[70px] w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
        >
          <span className="inline-grid h-9 w-9 place-items-center rounded-xl border border-emerald-400/35 bg-gradient-to-br from-emerald-400/20 to-sky-400/20 font-mono text-xs text-emerald-300">
            &lt;/&gt;
          </span>
          <span>
            Android<span className="text-emerald-400">WebDev</span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex"
        >
          <Link href="/#services" className="transition hover:text-white">
            Services
          </Link>
          <Link href="/#industries" className="transition hover:text-white">
            Industries
          </Link>
          <Link href="/#case-studies" className="transition hover:text-white">
            Case Studies
          </Link>
          <Link href="/#cost-guides" className="transition hover:text-white">
            Cost Guides
          </Link>
          <Link href="/#estimator" className="transition hover:text-white">
            Estimator
          </Link>
          <Link
            href="/#contact"
            className="rounded-xl bg-emerald-400 px-4 py-2 font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Start a Project
          </Link>
        </nav>

        <NavDrawer />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-800/80 py-10 text-sm text-slate-400">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} AndroidWebDev. Built on Next.js App
          Router &amp; Cloudflare Edge.
        </p>
        <div className="flex flex-wrap gap-6">
          <Link
            href="/services/android-app-development"
            className="transition hover:text-white"
          >
            Android Apps
          </Link>
          <Link
            href="/services/nextjs-web-platforms"
            className="transition hover:text-white"
          >
            Next.js Platforms
          </Link>
          <Link
            href="/cost-to-build/fintech-telemedicine-app-2027"
            className="transition hover:text-white"
          >
            Cost Guides
          </Link>
          <Link
            href="/guides/nextjs-seo-silo-architecture"
            className="transition hover:text-white"
          >
            SEO Guides
          </Link>
          <Link
            href="/blog/rsc-first-nextjs-on-cloudflare"
            className="transition hover:text-white"
          >
            Blog
          </Link>
          <Link href="/studio" className="transition hover:text-white">
            Studio
          </Link>
        </div>
      </div>
    </footer>
  );
}
