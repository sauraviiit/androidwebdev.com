"use client";

import { Calendar, CheckCircle2, Clock } from "lucide-react";
import { useState } from "react";

const CAL_LINK = process.env.NEXT_PUBLIC_CAL_LINK || "";

const SAMPLE_SLOTS = [
  "Tomorrow · 10:30 AM",
  "Tomorrow · 2:00 PM",
  "Thu · 11:00 AM",
  "Thu · 4:30 PM",
];

export function CalBookingEmbed({
  clientName,
  clientEmail,
}: {
  clientName?: string;
  clientEmail?: string;
}) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  if (CAL_LINK) {
    const url = new URL(CAL_LINK);
    if (clientName) url.searchParams.set("name", clientName);
    if (clientEmail) url.searchParams.set("email", clientEmail);
    url.searchParams.set("embed", "true");

    return (
      <div className="mt-6 overflow-hidden rounded-2xl border border-emerald-400/30 bg-slate-950">
        <div className="flex items-center gap-2 border-b border-slate-800 px-4 py-3 text-xs font-semibold text-emerald-300">
          <Calendar className="h-4 w-4" />
          Book Your 15-Minute Discovery Call (Cal.com)
        </div>
        <iframe
          src={url.toString()}
          title="Schedule 15-minute discovery call"
          className="h-[440px] w-full border-0 bg-white"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-slate-950/90 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-white">
          <Calendar className="h-4 w-4 text-emerald-400" />
          Book Your 15-Minute Discovery Call
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
          <Clock className="h-3 w-3" /> 15 min &middot; Google Meet
        </span>
      </div>

      <p className="mt-1.5 text-xs text-slate-400">
        Pick an instant engineering slot while your itemized breakdown is on
        its way to{" "}
        <span className="text-slate-200">{clientEmail || "your inbox"}</span>.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {SAMPLE_SLOTS.map((slot) => (
          <button
            key={slot}
            type="button"
            onClick={() => setSelectedSlot(slot)}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              selectedSlot === slot
                ? "border-emerald-400 bg-emerald-400/15 text-emerald-300"
                : "border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700"
            }`}
          >
            {slot}
          </button>
        ))}
      </div>

      {selectedSlot ? (
        <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
          <CheckCircle2 className="h-4 w-4" />
          Slot requested for {selectedSlot}. Calendar invite details follow via
          email.
        </p>
      ) : null}
    </div>
  );
}
