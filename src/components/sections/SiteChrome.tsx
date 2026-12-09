import { ArrowUpRight, Phone, ShieldCheck, Star } from "lucide-react";
import Link from "next/link";
import { FooterOfficesGrid } from "@/components/sections/FooterOfficesGrid";
import { GlobalCtaDrawer } from "@/components/ui/GlobalCtaDrawer";
import { HeaderNav } from "@/components/ui/HeaderNav";
import { NavDrawer } from "@/components/ui/NavDrawer";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 h-20 border-b border-white/12 bg-black/85 backdrop-blur-md">
      <div className="site-container relative flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
        >
          <span className="inline-grid h-8 w-8 place-items-center rounded-lg bg-[#0066FF] font-mono text-sm font-extrabold text-white shadow-md shadow-blue-600/30">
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
              className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-[#0052CC]"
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
    <footer
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #050B18 55%, #0052D4 100%)",
      }}
      className="border-t border-white/12 pt-16 pb-10 text-sm text-slate-200"
    >
      <div className="site-container">
        {/* TIER 1: Brand + Partner Badges (Left) & Review/Rating Card (Right) */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 md:flex-row md:items-center">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-white"
            >
              <span className="inline-grid h-9 w-9 place-items-center rounded-lg bg-[#0066FF] font-mono text-base font-extrabold text-white shadow-md shadow-blue-600/30">
                A
              </span>
              <span>
                android<span className="font-semibold text-slate-300">webdev</span>
              </span>
            </Link>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0066FF]" />
                ISO-Aligned Engineering SDLC
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200">
                Cloudflare Edge Partner
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200">
                Kotlin &amp; Next.js Specialists
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 backdrop-blur-md">
            <div className="flex items-center gap-1 text-amber-400">
              <Star className="h-4 w-4 fill-amber-400" />
              <Star className="h-4 w-4 fill-amber-400" />
              <Star className="h-4 w-4 fill-amber-400" />
              <Star className="h-4 w-4 fill-amber-400" />
              <Star className="h-4 w-4 fill-amber-400" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">4.9 / 5.0 Client Rating</p>
              <p className="text-[11px] text-slate-300">
                95+ Lighthouse Score &amp; Sub-1.8s LCP Guarantee
              </p>
            </div>
          </div>
        </div>

        {/* TIER 2: 6-Card Global Offices Grid with Interactive 1/2 Arrow Toggle */}
        <div className="border-b border-white/12 py-10">
          <p className="label-uppercase mb-5 text-slate-300">
            Global Engineering &amp; Strategy Desks
          </p>
          <FooterOfficesGrid />
        </div>

        {/* TIER 3: 6-Column Navigation Links + Get In Touch + Socials */}
        <div className="grid gap-8 py-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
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
              <li><Link href="/media-manager" className="hover:text-white">Media Manager</Link></li>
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

        {/* TIER 4: 3 Translucent Glass Business Unit Cards + Legal Bar */}
        <div className="border-t border-white/15 pt-8 pb-8">
          <p className="text-xs font-semibold text-white">
            Divisions Under AndroidWebDev Group
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <Link
              href="/services/ai-and-generative-ai"
              className="flex h-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 text-lg font-bold tracking-tight text-white backdrop-blur-md transition hover:bg-white/15"
            >
              AndroidWebDev <span className="ml-1 font-light text-sky-200">AI</span>
            </Link>
            <Link
              href="/services/android-app-development"
              className="flex h-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 text-lg font-bold tracking-tight text-white backdrop-blur-md transition hover:bg-white/15"
            >
              AndroidWebDev <span className="ml-1.5 text-xs font-normal uppercase tracking-widest text-sky-200">MOBILE</span>
            </Link>
            <Link
              href="/services/nextjs-web-platforms"
              className="flex h-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 text-lg font-bold tracking-tight text-white backdrop-blur-md transition hover:bg-white/15"
            >
              AndroidWebDev <span className="ml-1.5 text-xs font-normal uppercase tracking-widest text-sky-200">CLOUD</span>
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-slate-300">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/sitemap.xml" className="underline hover:text-white">
              Sitemap
            </Link>
            <span>|</span>
            <Link href="/cost-calculator" className="underline hover:text-white">
              Cost Calculator
            </Link>
            <span>|</span>
            <Link href="/media-manager" className="underline hover:text-white">
              Media Manager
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
