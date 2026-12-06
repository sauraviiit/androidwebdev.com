"use client";

import { useEffect } from "react";
import type { AttributionData } from "@/lib/pricing-engine";

const STORAGE_KEY = "awd_attribution_v1";

const EMPTY_ATTRIBUTION: AttributionData = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  gclid: "",
  landingPage: "/",
  currentPage: "/",
  referrer: "",
};

export function syncAttribution(): AttributionData {
  if (typeof window === "undefined") {
    return EMPTY_ATTRIBUTION;
  }

  const params = new URLSearchParams(window.location.search);
  const currentPage = window.location.pathname + window.location.search;

  let stored: Partial<AttributionData> = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as Partial<AttributionData>;
    }
  } catch {
    stored = {};
  }

  const next: AttributionData = {
    utm_source: params.get("utm_source") || stored.utm_source || "",
    utm_medium: params.get("utm_medium") || stored.utm_medium || "",
    utm_campaign: params.get("utm_campaign") || stored.utm_campaign || "",
    gclid: params.get("gclid") || stored.gclid || "",
    landingPage: stored.landingPage || currentPage,
    currentPage,
    referrer: stored.referrer || document.referrer || "",
  };

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage restrictions
  }

  return next;
}

export function useAttribution(): () => AttributionData {
  useEffect(() => {
    syncAttribution();
  }, []);

  return syncAttribution;
}

export function AttributionTracker() {
  useAttribution();
  return null;
}
