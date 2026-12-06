import Link from "next/link";
import { GlobalCtaDrawer } from "@/components/ui/GlobalCtaDrawer";
import { HeaderNav } from "@/components/ui/HeaderNav";
import { NavDrawer } from "@/components/ui/NavDrawer";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/95 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
        >
          <span className="inline-grid h-8 w-8 place-items-center rounded-lg bg-[#146ef5] font-mono text-sm font-extrabold text-white shadow-md shadow-blue-600/30">
            A
          </span>
          <span className="tracking-tight">
            android<span className="font-semibold text-slate-300">webdev</span>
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
    <footer className="border-t border-white/10 bg-black py-14 text-sm text-slate-400">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-grid h-7 w-7 place-items-center rounded-md bg-[#146ef5] font-mono text-xs font-extrabold text-white">
                A
              </span>
              <span className="text-base font-bold text-white">
                androidwebdev
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Engineering native Android apps, Next.js edge platforms, and
              compliance-ready AI systems.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-white">
              Services
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/services/android-app-development" className="hover:text-white">
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link href="/services/nextjs-web-platforms" className="hover:text-white">
                  Custom Web &amp; SaaS
                </Link>
              </li>
              <li>
                <Link href="/services/ai-and-generative-ai" className="hover:text-white">
                  AI &amp; Generative AI
                </Link>
              </li>
              <li>
                <Link href="/services/edge-apis-and-cloud" className="hover:text-white">
                  Cloud &amp; Cybersecurity
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-white">
              Industries &amp; Work
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/industries/healthcare-and-telemedicine" className="hover:text-white">
                  Healthcare &amp; HIPAA
                </Link>
              </li>
              <li>
                <Link href="/industries/fintech-and-commerce" className="hover:text-white">
                  FinTech &amp; Banking
                </Link>
              </li>
              <li>
                <Link href="/case-studies/edge-first-mobile-web-replatform" className="hover:text-white">
                  Featured Case Studies
                </Link>
              </li>
              <li>
                <Link href="/#industries" className="hover:text-white">
                  All 21 Sectors
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-white">
              Tools &amp; Media
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/cost-calculator" className="hover:text-white">
                  App &amp; AI Cost Calculator
                </Link>
              </li>
              <li>
                <Link href="/cost-to-build/fintech-telemedicine-app-2027" className="hover:text-white">
                  2027 Cost Guides
                </Link>
              </li>
              <li>
                <Link href="/guides/nextjs-seo-silo-architecture" className="hover:text-white">
                  Engineering Guides
                </Link>
              </li>
              <li>
                <Link href="/studio" className="hover:text-white">
                  Media &amp; CMS Studio
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} AndroidWebDev. All rights reserved.</p>
          <p>Hosted on Cloudflare Workers &middot; Managed via MEDIA_REGISTRY &amp; Sanity CMS</p>
        </div>
      </div>
    </footer>
  );
}
