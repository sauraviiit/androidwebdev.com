import { MotionProvider } from "@/components/motion/MotionProvider";
import { SiteFooter, SiteHeader } from "@/components/sections/SiteChrome";
import { FloatingChatWidget } from "@/components/ui/FloatingChatWidget";
import { AttributionTracker } from "@/lib/hooks/useAttribution";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionProvider>
      <AttributionTracker />
      <div className="relative flex min-h-screen flex-col bg-black text-white">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingChatWidget />
      </div>
    </MotionProvider>
  );
}
