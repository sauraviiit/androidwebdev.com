import { ArrowUpRight, Phone } from "lucide-react";
import Link from "next/link";
import { GlobalCtaDrawer } from "@/components/ui/GlobalCtaDrawer";
import { HeaderNav } from "@/components/ui/HeaderNav";
import { NavDrawer } from "@/components/ui/NavDrawer";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/95 backdrop-blur-md">
      <div className="relative mx-auto flex h-[74px] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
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
    <footer className="bg-gradient-to-b from-black via-[#061c4e] to-[#0b3388] pt-16 pb-10 text-sm text-slate-200">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        {/* 6-Column Enterprise Footer Grid (Matching Reference Screenshot) */}
        <div className="grid gap-8 pb-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          <div>
            <h3 className="text-sm font-bold text-white">Our Company</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
              <li><Link href="/#services" className="hover:text-white">About</Link></li>
              <li><Link href="/#ai-lab" className="hover:text-white">AI Lab</Link></li>
              <li><Link href="/#case-studies" className="hover:text-white">Case Studies</Link></li>
              <li><Link href="/#faq" className="hover:text-white">FAQ</Link></li>
              <li><Link href="/industries/healthcare-and-telemedicine" className="hover:text-white">Compliances</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
              <li><Link href="/services/ui-ux-product-design" className="hover:text-white">Product Design</Link></li>
              <li><Link href="/services/android-app-development" className="hover:text-white">Mobile App Development</Link></li>
              <li><Link href="/services/nextjs-web-platforms" className="hover:text-white">Software Development</Link></li>
              <li><Link href="/services/edge-apis-and-cloud" className="hover:text-white">Cloud Services</Link></li>
              <li><Link href="/services/dedicated-engineering-teams" className="hover:text-white">Dedicated Teams</Link></li>
              <li>
                <Link href="/#services" className="inline-flex items-center gap-1 font-semibold text-white hover:underline">
                  View More <ArrowUpRight className="h-3 w-3" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">Portfolio</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
              <li><Link href="/case-studies/edge-first-mobile-web-replatform" className="hover:text-white">FinTech Replatform</Link></li>
              <li><Link href="/case-studies/hipaa-telehealth-ai-triage" className="hover:text-white">HIPAA AI Triage</Link></li>
              <li><Link href="/case-studies/omnichannel-commerce-android-next" className="hover:text-white">Omnichannel Commerce</Link></li>
              <li><Link href="/cost-calculator" className="hover:text-white">Cost Calculator</Link></li>
              <li>
                <Link href="/#case-studies" className="inline-flex items-center gap-1 font-semibold text-white hover:underline">
                  View More <ArrowUpRight className="h-3 w-3" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">Technologies</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
              <li><Link href="/services/ai-and-generative-ai" className="hover:text-white">Artificial Intelligence</Link></li>
              <li><Link href="/services/android-app-development" className="hover:text-white">Kotlin &amp; Compose</Link></li>
              <li><Link href="/services/nextjs-web-platforms" className="hover:text-white">Next.js App Router</Link></li>
              <li><Link href="/services/edge-apis-and-cloud" className="hover:text-white">Cloudflare Edge</Link></li>
              <li><Link href="/studio" className="hover:text-white">Sanity CMS Studio</Link></li>
              <li>
                <Link href="/#estimator" className="inline-flex items-center gap-1 font-semibold text-white hover:underline">
                  View More <ArrowUpRight className="h-3 w-3" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">Industries</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
              <li><Link href="/industries/healthcare-and-telemedicine" className="hover:text-white">Healthcare</Link></li>
              <li><Link href="/industries/fintech-and-commerce" className="hover:text-white">Finance</Link></li>
              <li><Link href="/industries/automotive-connected-vehicles" className="hover:text-white">Automotive</Link></li>
              <li><Link href="/industries/edtech-and-elearning" className="hover:text-white">Education</Link></li>
              <li><Link href="/industries/ev-and-clean-energy" className="hover:text-white">EV &amp; Energy</Link></li>
              <li><Link href="/industries/ecommerce-and-retail" className="hover:text-white">eCommerce</Link></li>
              <li>
                <Link href="/#industries" className="inline-flex items-center gap-1 font-semibold text-white hover:underline">
                  View More <ArrowUpRight className="h-3 w-3" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">Resources</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
              <li><Link href="/blog/rsc-first-nextjs-on-cloudflare" className="hover:text-white">Blogs</Link></li>
              <li><Link href="/guides/nextjs-seo-silo-architecture" className="hover:text-white">Guides</Link></li>
              <li><Link href="/cost-to-build/fintech-telemedicine-app-2027" className="hover:text-white">2027 Cost Guides</Link></li>
              <li><Link href="/studio" className="hover:text-white">Media Manager</Link></li>
            </ul>

            <div className="mt-5">
              <GlobalCtaDrawer
                label="Get In Touch"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-slate-950 shadow-lg transition hover:bg-slate-100"
              />
            </div>

            <div className="mt-4 flex items-center gap-2.5">
              <a
                href="https://www.linkedin.com/in/sauraviiit/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-8 w-8 place-items-center rounded-lg border border-white/25 bg-white/10 text-xs font-bold text-white hover:bg-white/20"
              >
                in
              </a>
              <a
                href="https://github.com/sauraviiit/androidwebdev.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-8 w-8 place-items-center rounded-lg border border-white/25 bg-white/10 text-xs font-bold text-white hover:bg-white/20"
              >
                GH
              </a>
              <Link
                href="/cost-calculator"
                aria-label="Schedule Call"
                className="grid h-8 w-8 place-items-center rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20"
              >
                <Phone className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Business Units Strip */}
        <div className="border-t border-white/15 pt-8 pb-8">
          <p className="text-xs font-semibold text-white">
            Divisions Under AndroidWebDev
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <Link
              href="/services/ai-and-generative-ai"
              className="flex h-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 text-lg font-bold tracking-tight text-white transition hover:bg-white/15"
            >
              AndroidWebDev <span className="ml-1 font-light text-sky-200">AI</span>
            </Link>
            <Link
              href="/services/android-app-development"
              className="flex h-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 text-lg font-bold tracking-tight text-white transition hover:bg-white/15"
            >
              AndroidWebDev <span className="ml-1.5 text-xs font-normal uppercase tracking-widest text-sky-200">MOBILE</span>
            </Link>
            <Link
              href="/services/nextjs-web-platforms"
              className="flex h-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 text-lg font-bold tracking-tight text-white transition hover:bg-white/15"
            >
              AndroidWebDev <span className="ml-1.5 text-xs font-normal uppercase tracking-widest text-sky-200">CLOUD</span>
            </Link>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-slate-300">
          <div className="flex items-center gap-4">
            <Link href="/sitemap.xml" className="underline hover:text-white">
              Sitemap
            </Link>
            <span>|</span>
            <Link href="/cost-calculator" className="underline hover:text-white">
              Cost Calculator
            </Link>
            <span>|</span>
            <Link href="/studio" className="underline hover:text-white">
              CMS Studio
            </Link>
          </div>
          <p>
            Copyright &copy; {new Date().getFullYear()} AndroidWebDev. All
            Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
