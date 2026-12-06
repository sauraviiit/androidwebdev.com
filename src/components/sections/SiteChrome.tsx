import Link from "next/link";
import { GlobalCtaDrawer } from "@/components/ui/GlobalCtaDrawer";
import { HeaderNav } from "@/components/ui/HeaderNav";
import { NavDrawer } from "@/components/ui/NavDrawer";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
        >
          <span className="inline-grid h-8 w-8 place-items-center rounded-lg bg-[#146ef5] font-mono text-sm font-extrabold text-white shadow-md shadow-blue-600/30">
            A
          </span>
          <span className="tracking-tight">
            android<span className="text-slate-300 font-semibold">webdev</span>
          </span>
        </Link>

        <HeaderNav />

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <GlobalCtaDrawer
              label="Contact Us"
              className="inline-flex items-center gap-2 rounded-full bg-[#146ef5] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-600"
            />
          </div>
          <NavDrawer />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black py-12 text-sm text-slate-400">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="inline-grid h-7 w-7 place-items-center rounded-md bg-[#146ef5] font-mono text-xs font-extrabold text-white">
            A
          </span>
          <p className="text-slate-300">
            &copy; {new Date().getFullYear()} AndroidWebDev. Built on Next.js
            App Router &amp; Cloudflare Edge.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-xs sm:text-sm">
          <Link
            href="/services/android-app-development"
            className="transition hover:text-white"
          >
            Mobile Apps
          </Link>
          <Link
            href="/services/ai-and-generative-ai"
            className="transition hover:text-white"
          >
            AI Engineering
          </Link>
          <Link
            href="/cost-calculator"
            className="transition hover:text-white"
          >
            Cost Calculator
          </Link>
          <Link
            href="/cost-to-build/fintech-telemedicine-app-2027"
            className="transition hover:text-white"
          >
            Cost Guides
          </Link>
          <Link href="/studio" className="transition hover:text-white">
            Media &amp; CMS Studio
          </Link>
        </div>
      </div>
    </footer>
  );
}
