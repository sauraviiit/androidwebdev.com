import type { Metadata } from "next";
import { MediaManagerClient } from "@/components/ui/MediaManagerClient";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Hero Video & Marquee Logo Media Manager",
  description:
    "Upload and update hero background videos, poster images, partner badges, and scrolling awards marquee logos live.",
  path: "/media-manager",
  seo: { noIndex: true },
});

export default function MediaManagerPage() {
  return (
    <section className="bg-black py-14 sm:py-20">
      <div className="site-container">
        <div className="mb-8 max-w-3xl">
          <p className="label-uppercase text-[#0066FF]">
            AndroidWebDev Site Media Admin
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Hero Background Video &amp; Marquee Logo Manager
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Bookmark this URL (<code>https://androidwebdev.com/media-manager</code>) to upload or swap your full-bleed Hero video, change partner logos, and customize the right-to-left scrolling marquee strip anytime without rebuilding code.
          </p>
        </div>

        <MediaManagerClient />
      </div>
    </section>
  );
}
