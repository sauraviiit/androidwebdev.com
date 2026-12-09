import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const marketingCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.googletagmanager.com https://app.cal.com https://cal.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.sanity.io https:",
  "media-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.sanity.io https://challenges.cloudflare.com https://www.google-analytics.com https://app.cal.com https://cal.com",
  "frame-src https://challenges.cloudflare.com https://app.cal.com https://cal.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const studioCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.sanity.io",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.sanity.io https://*.sanity.io",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://*.sanity.io wss://*.sanity.io",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
].join("; ");

const baseSecurityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains; preload",
  },
];

interface SanityRedirectDoc {
  source?: string;
  destination?: string;
  isPermanent?: boolean;
}

async function fetchSanityRedirects() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  if (!projectId || !/^[a-z0-9-]+$/.test(projectId)) {
    return [];
  }

  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";
  const query = encodeURIComponent(
    '*[_type == "redirect" && defined(source) && defined(destination)]{ source, destination, isPermanent }'
  );
  const url = `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}?query=${query}`;

  try {
    const res = await fetch(url, { next: { revalidate: 300 } });
    if (!res.ok) return [];
    const json = (await res.json()) as { result?: SanityRedirectDoc[] };
    return (json.result ?? [])
      .filter(
        (r): r is Required<Pick<SanityRedirectDoc, "source" | "destination">> & SanityRedirectDoc =>
          Boolean(r.source?.startsWith("/") && r.destination)
      )
      .map((r) => ({
        source: r.source,
        destination: r.destination,
        permanent: r.isPermanent ?? true,
      }));
  } catch {
    return [];
  }
}

const nextConfig: NextConfig = {
  trailingSlash: false,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    return fetchSanityRedirects();
  },
  async headers() {
    return [
      {
        source: "/studio/:path*",
        headers: [
          ...baseSecurityHeaders,
          { key: "Content-Security-Policy", value: studioCsp },
        ],
      },
      {
        source: "/((?!studio).*)",
        headers: [
          ...baseSecurityHeaders,
          { key: "Content-Security-Policy", value: marketingCsp },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
