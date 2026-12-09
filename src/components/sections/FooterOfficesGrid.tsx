"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface OfficeHub {
  id: string;
  country: string;
  flag: string;
  locations: { city: string; address: string }[];
}

const GLOBAL_HUBS: OfficeHub[] = [
  {
    id: "in",
    country: "India",
    flag: "🇮🇳",
    locations: [
      { city: "Bengaluru Studio", address: "HSR Layout Sector 2, Karnataka 560102" },
      { city: "Noida Delivery Hub", address: "Sector 62 Tech Corridor, UP 201309" },
    ],
  },
  {
    id: "us",
    country: "United States",
    flag: "🇺🇸",
    locations: [
      { city: "New York Desk", address: "79 Madison Ave, Suite 602, NY 10016" },
      { city: "Austin Hub", address: "600 Congress Ave, TX 78701" },
    ],
  },
  {
    id: "uk",
    country: "United Kingdom",
    flag: "🇬🇧",
    locations: [
      { city: "London Office", address: "120 Moorgate, London EC2M 6UR" },
    ],
  },
  {
    id: "ae",
    country: "UAE",
    flag: "🇦🇪",
    locations: [
      { city: "Dubai Office", address: "Internet City Building 3, Dubai" },
      { city: "Abu Dhabi Desk", address: "Al Maryah Island, ADGM Square" },
    ],
  },
  {
    id: "ca",
    country: "Canada",
    flag: "🇨🇦",
    locations: [
      { city: "Toronto Studio", address: "215 Spadina Ave, Suite 400, ON" },
    ],
  },
  {
    id: "au",
    country: "Australia",
    flag: "🇦🇺",
    locations: [
      { city: "Sydney Partner Hub", address: "200 Barangaroo Ave, NSW 2000" },
    ],
  },
];

export function FooterOfficesGrid() {
  const [indices, setIndices] = useState<Record<string, number>>({});

  function cycleOffice(hub: OfficeHub, delta: number) {
    const len = hub.locations.length;
    if (len <= 1) return;
    setIndices((prev) => {
      const current = prev[hub.id] ?? 0;
      const next = (current + delta + len) % len;
      return { ...prev, [hub.id]: next };
    });
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
      {GLOBAL_HUBS.map((hub) => {
        const idx = indices[hub.id] ?? 0;
        const current = hub.locations[idx] ?? hub.locations[0]!;
        const multi = hub.locations.length > 1;

        return (
          <div
            key={hub.id}
            className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/5 p-4 backdrop-blur-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white">
                  <span aria-hidden="true">{hub.flag}</span>
                  {hub.country}
                </span>

                {multi ? (
                  <div className="flex items-center gap-1 text-[10px] text-slate-300">
                    <button
                      type="button"
                      onClick={() => cycleOffice(hub, -1)}
                      aria-label={`Previous ${hub.country} office`}
                      className="rounded p-0.5 hover:bg-white/15 hover:text-white"
                    >
                      <ChevronLeft className="h-3 w-3" />
                    </button>
                    <span className="font-mono">
                      {idx + 1}/{hub.locations.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => cycleOffice(hub, 1)}
                      aria-label={`Next ${hub.country} office`}
                      className="rounded p-0.5 hover:bg-white/15 hover:text-white"
                    >
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                ) : null}
              </div>

              <p className="mt-2.5 text-xs font-semibold text-sky-200">
                {current.city}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                {current.address}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
