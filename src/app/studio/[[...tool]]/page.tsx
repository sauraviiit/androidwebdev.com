import type { Metadata } from "next";
import { isSanityConfigured } from "@/sanity/lib/client";
import { StudioClient } from "./StudioClient";

export const metadata: Metadata = {
  title: "Sanity Studio | AndroidWebDev",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return <StudioClient configured={isSanityConfigured} />;
}
