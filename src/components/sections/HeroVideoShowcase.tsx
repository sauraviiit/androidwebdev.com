"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { GlobalCtaDrawer } from "@/components/ui/GlobalCtaDrawer";
import {
  DEFAULT_SITE_MEDIA_CONFIG,
  type SiteMediaConfig,
} from "@/lib/media/site-config";

export function HeroVideoShowcase({
  initialConfig = DEFAULT_SITE_MEDIA_CONFIG,
}: {
  initialConfig?: SiteMediaConfig;
}) {
  const [config, setConfig] = useState<SiteMediaConfig>(initialConfig);

  useEffect(() => {
    let active = true;
    fetch("/api/site-media", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { ok?: boolean; config?: SiteMediaConfig }) => {
        if (active && data.ok && data.config) {
          setConfig(data.config);
        }
      })
      .catch(() => {
        // Keep initial SSR config silently on network error
      });
    return () => {
      active = false;
    };
  }, []);

  const repeatedMarquee = [...config.marqueeLogos, ...config.marqueeLogos];

  return (
    <>
      {/* Full-Bleed Hero Section */}
      <section className="relative flex min-h-[calc(100vh-80px)] w-full flex-col justify-end overflow-hidden bg-black">
        {/* Background Poster (Immediate LCP) */}
        <Image
          src={config.heroPosterUrl || "/media/hero-cinematic.jpg"}
          alt="AndroidWebDev digital engineering showcase"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Background AutoPlay Muted Loop Video Overlay (when configured) */}
        {config.heroVideoUrl ? (
          <video
            key={config.heroVideoUrl}
            src={config.heroVideoUrl}
            poster={config.heroPosterUrl || "/media/hero-cinematic.jpg"}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}

        {/* Readability Overlay Gradient matching spec */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.85) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent"
        />

        {/* Foreground Content anchored toward bottom */}
        <div className="site-container relative z-10 pb-14 pt-28 lg:pb-16">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            {/* Bottom-Left H1 + 2-Line Muted Subtitle + Blue Pill CTA */}
            <div className="max-w-2xl">
              <h1 className="heading-h1 text-white">
                {config.heroHeadline}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
                {config.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <GlobalCtaDrawer
                  label="Consult Our Strategy Team ↗"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-600/30 transition hover:bg-[#0052CC]"
                />
              </div>
            </div>

            {/* Bottom-Right Official AI Partners + 1px Vertical Divider */}
            <div className="shrink-0">
              <p className="label-uppercase mb-3 text-slate-300">
                {config.aiPartnersLabel || "OFFICIAL AI PARTNERS"}
              </p>
              <div className="flex flex-wrap items-center gap-5">
                {config.aiPartners.map((partner, idx) => (
                  <div key={partner.id} className="flex items-center gap-5">
                    {idx > 0 ? (
                      <span
                        aria-hidden="true"
                        className="h-6 w-px bg-white/25"
                      />
                    ) : null}
                    {partner.logoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={partner.logoUrl}
                        alt={partner.name}
                        className="h-6 w-auto max-w-[130px] object-contain brightness-0 invert"
                      />
                    ) : (
                      <span className="text-lg font-bold tracking-tight text-white">
                        {partner.name}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Partner Logo Marquee directly below Hero CTA */}
      <section
        aria-label="Awards and recognitions marquee"
        className="border-y border-white/12 bg-black py-5"
      >
        <div className="marquee-group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
          <div className="animate-marquee items-center">
            {repeatedMarquee.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="mx-7 flex shrink-0 items-center gap-3 opacity-85 transition hover:opacity-100 sm:mx-10"
              >
                {item.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.logoUrl}
                    alt={item.name}
                    className="h-8 w-auto max-w-[140px] object-contain brightness-0 invert"
                  />
                ) : (
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#0066FF]" />
                    <div className="leading-tight">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-white sm:text-sm">
                        {item.name}
                      </p>
                      {item.subtitle ? (
                        <p className="text-[10px] tracking-wide text-slate-400">
                          {item.subtitle}
                        </p>
                      ) : null}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
