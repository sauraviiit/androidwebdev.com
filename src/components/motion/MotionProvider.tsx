"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const DesktopLazyMotion = dynamic(
  () =>
    import("motion/react").then((mod) => {
      function MotionWrapper({ children }: { children: React.ReactNode }) {
        return (
          <mod.LazyMotion features={mod.domAnimation} strict>
            {children}
          </mod.LazyMotion>
        );
      }
      return MotionWrapper;
    }),
  { ssr: false }
);

const MEDIA_QUERY =
  "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(MEDIA_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(MEDIA_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const enableMotion = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  if (!enableMotion) {
    return <>{children}</>;
  }

  return <DesktopLazyMotion>{children}</DesktopLazyMotion>;
}
