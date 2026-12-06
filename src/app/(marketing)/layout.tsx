import { MotionProvider } from "@/components/motion/MotionProvider";
import { SiteFooter, SiteHeader } from "@/components/sections/SiteChrome";
import { AttributionTracker } from "@/lib/hooks/useAttribution";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionProvider>
      <AttributionTracker />
      <div className="relative flex min-h-screen flex-col">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_18%_12%,rgba(61,220,132,0.13),transparent_36%),radial-gradient(circle_at_82%_16%,rgba(56,189,248,0.11),transparent_38%)]"
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
    </MotionProvider>
  );
}
