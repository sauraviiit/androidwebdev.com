"use client";

import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Film,
  ImagePlus,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Sparkles,
  Trash2,
  UploadCloud,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  DEFAULT_SITE_MEDIA_CONFIG,
  type HeroPartnerLogo,
  type MarqueeLogoItem,
  type SiteMediaConfig,
} from "@/lib/media/site-config";

export function MediaManagerClient() {
  const [config, setConfig] = useState<SiteMediaConfig>(
    DEFAULT_SITE_MEDIA_CONFIG
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [adminKey, setAdminKey] = useState("");
  const [authRequired, setAuthRequired] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/site-media", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { ok?: boolean; config?: SiteMediaConfig; authRequired?: boolean }) => {
        if (!active) return;
        if (data.ok && data.config) {
          setConfig(data.config);
        }
        if (typeof data.authRequired === "boolean") {
          setAuthRequired(data.authRequired);
        }
      })
      .catch(() => {
        if (!active) return;
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function uploadFile(
    file: File,
    kind: "video" | "logo",
    keyLabel: string,
    onUrl: (url: string) => void
  ) {
    setUploadingKey(keyLabel);
    setStatusMsg(null);
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("kind", kind);
      const headers: Record<string, string> = {};
      if (adminKey.trim()) {
        headers["x-media-admin-key"] = adminKey.trim();
      }

      const res = await fetch("/api/site-media", {
        method: "POST",
        headers,
        body: form,
      });
      const json = (await res.json()) as {
        ok?: boolean;
        url?: string;
        error?: string;
      };

      if (!res.ok || !json.ok || !json.url) {
        setStatusMsg({
          type: "error",
          text: json.error || "Upload failed. Try a smaller file or paste an external URL.",
        });
        return;
      }

      onUrl(json.url);
      setStatusMsg({
        type: "ok",
        text: "File uploaded! Click 'Save & Publish Live' below to make it live on the homepage.",
      });
    } catch {
      setStatusMsg({
        type: "error",
        text: "Network error during upload.",
      });
    } finally {
      setUploadingKey(null);
    }
  }

  async function handleSave() {
    setSaving(true);
    setStatusMsg(null);
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (adminKey.trim()) {
        headers["x-media-admin-key"] = adminKey.trim();
      }

      const res = await fetch("/api/site-media", {
        method: "PUT",
        headers,
        body: JSON.stringify(config),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        config?: SiteMediaConfig;
        error?: string;
      };

      if (!res.ok || !json.ok || !json.config) {
        setStatusMsg({
          type: "error",
          text: json.error || "Could not save configuration.",
        });
        return;
      }

      setConfig(json.config);
      setStatusMsg({
        type: "ok",
        text: "Saved & Published! Open the homepage now to see your updated Hero video and scrolling logos live.",
      });
    } catch {
      setStatusMsg({ type: "error", text: "Failed to save media config." });
    } finally {
      setSaving(false);
    }
  }

  function addMarqueeItem() {
    const newItem: MarqueeLogoItem = {
      id: `logo-${Date.now()}`,
      name: "New Award / Partner",
      subtitle: "Verified Recognition",
      logoUrl: "",
    };
    setConfig((prev) => ({
      ...prev,
      marqueeLogos: [...prev.marqueeLogos, newItem],
    }));
  }

  function updateMarqueeItem(index: number, patch: Partial<MarqueeLogoItem>) {
    setConfig((prev) => ({
      ...prev,
      marqueeLogos: prev.marqueeLogos.map((item, i) =>
        i === index ? { ...item, ...patch } : item
      ),
    }));
  }

  function moveMarqueeItem(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= config.marqueeLogos.length) return;
    setConfig((prev) => {
      const next = [...prev.marqueeLogos];
      const [moved] = next.splice(index, 1);
      if (moved) {
        next.splice(target, 0, moved);
      }
      return { ...prev, marqueeLogos: next };
    });
  }

  function removeMarqueeItem(index: number) {
    setConfig((prev) => ({
      ...prev,
      marqueeLogos: prev.marqueeLogos.filter((_, i) => i !== index),
    }));
  }

  function addPartnerItem() {
    const newPartner: HeroPartnerLogo = {
      id: `partner-${Date.now()}`,
      name: "New AI Partner",
      logoUrl: "",
    };
    setConfig((prev) => ({
      ...prev,
      aiPartners: [...prev.aiPartners, newPartner],
    }));
  }

  function updatePartnerItem(index: number, patch: Partial<HeroPartnerLogo>) {
    setConfig((prev) => ({
      ...prev,
      aiPartners: prev.aiPartners.map((item, i) =>
        i === index ? { ...item, ...patch } : item
      ),
    }));
  }

  function removePartnerItem(index: number) {
    setConfig((prev) => ({
      ...prev,
      aiPartners: prev.aiPartners.filter((_, i) => i !== index),
    }));
  }

  if (loading) {
    return (
      <div className="flex min-h-[320px] items-center justify-center rounded-3xl border border-white/10 bg-[#121212] p-12 text-slate-300">
        <Loader2 className="mr-2.5 h-5 w-5 animate-spin text-[#0066FF]" />
        Loading Media Manager configuration...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/12 bg-[#121212] p-5">
        <div>
          <p className="label-uppercase text-[#0066FF]">Live Cloudflare KV Media Control</p>
          <p className="mt-1 text-sm text-slate-300">
            Yahan se Hero background video, Award/Partner marquee logos (jo CTA ke niche right-to-left scroll hote hain), aur Hero text directly change karein.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {authRequired ? (
            <input
              type="password"
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              placeholder="Admin Key (MEDIA_ADMIN_KEY)"
              className="rounded-xl border border-white/15 bg-black px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#0066FF] focus:outline-none"
            />
          ) : null}
          <Link
            href="/"
            className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white transition hover:border-white/40"
          >
            View Live Homepage ↗
          </Link>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] px-6 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-[#0052CC] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Save &amp; Publish Live
          </button>
        </div>
      </div>

      {statusMsg ? (
        <div
          className={`flex items-center gap-2.5 rounded-2xl border px-5 py-3.5 text-sm font-medium ${
            statusMsg.type === "ok"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
              : "border-rose-500/40 bg-rose-500/10 text-rose-200"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{statusMsg.text}</span>
        </div>
      ) : null}

      {/* SECTION 1: HERO VIDEO & COPY */}
      <section className="rounded-3xl border border-white/12 bg-[#121212] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-grid h-9 w-9 place-items-center rounded-xl bg-[#0066FF]/15 text-[#4d94ff]">
              <Film className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-xl font-bold text-white">
                1. Hero Background Video &amp; Overlay Text
              </h2>
              <p className="text-xs text-slate-400">
                Direct MP4/WebM upload karein (max 20 MB KV mein store hoga) ya kisi CDN / external video ka link paste karein.
              </p>
            </div>
          </div>
          {config.heroVideoUrl ? (
            <button
              type="button"
              onClick={() => setConfig((prev) => ({ ...prev, heroVideoUrl: "" }))}
              className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-slate-300 hover:border-rose-400/50 hover:text-rose-200"
            >
              Remove Video (Show Poster Only)
            </button>
          ) : null}
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Live Hero Video Preview */}
          <div className="lg:col-span-5">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-black">
              {config.heroVideoUrl ? (
                <video
                  key={config.heroVideoUrl}
                  src={config.heroVideoUrl}
                  poster={config.heroPosterUrl || "/media/hero-cinematic.jpg"}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={config.heroPosterUrl || "/media/hero-cinematic.jpg"}
                  alt="Hero poster preview"
                  className="h-full w-full object-cover"
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 to-black/85"
              />
              <div className="absolute bottom-3 left-4 right-4">
                <p className="line-clamp-2 text-sm font-bold text-white">
                  {config.heroHeadline}
                </p>
                <p className="mt-1 text-[11px] text-slate-300">
                  {config.heroVideoUrl ? "Video Active (autoPlay · muted · loop)" : "Poster Image Mode (Add video URL or upload file)"}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#0066FF]/50 bg-[#0066FF]/15 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0066FF]/25">
                {uploadingKey === "hero-video" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <UploadCloud className="h-4 w-4 text-[#4d94ff]" />
                )}
                Upload Hero Video (.mp4 / .webm)
                <input
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      void uploadFile(file, "video", "hero-video", (url) =>
                        setConfig((prev) => ({ ...prev, heroVideoUrl: url }))
                      );
                    }
                    e.target.value = "";
                  }}
                />
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-black px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-white/35">
                {uploadingKey === "hero-poster" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ImagePlus className="h-4 w-4 text-[#4d94ff]" />
                )}
                Upload Poster Image
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/avif"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      void uploadFile(file, "logo", "hero-poster", (url) =>
                        setConfig((prev) => ({ ...prev, heroPosterUrl: url }))
                      );
                    }
                    e.target.value = "";
                  }}
                />
              </label>
            </div>
          </div>

          {/* Text & URL Inputs */}
          <div className="space-y-4 lg:col-span-7">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Hero Video URL (MP4 / WebM or uploaded /api/site-media/asset/...)
              </label>
              <input
                type="text"
                value={config.heroVideoUrl}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, heroVideoUrl: e.target.value }))
                }
                placeholder="https://cdn.yourdomain.com/hero-loop.mp4"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-[#0066FF] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Hero Poster Image URL (shows instantly before video plays)
              </label>
              <input
                type="text"
                value={config.heroPosterUrl}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, heroPosterUrl: e.target.value }))
                }
                placeholder="/media/hero-cinematic.jpg"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-[#0066FF] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Hero H1 Headline
              </label>
              <input
                type="text"
                value={config.heroHeadline}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, heroHeadline: e.target.value }))
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm text-white focus:border-[#0066FF] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Hero 2-Line Subtitle
              </label>
              <textarea
                rows={2}
                value={config.heroSubtitle}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, heroSubtitle: e.target.value }))
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm text-white focus:border-[#0066FF] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: AWARDS & PARTNER MARQUEE LOGOS (RIGHT-TO-LEFT BELOW HERO CTA) */}
      <section className="rounded-3xl border border-white/12 bg-[#121212] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 className="text-xl font-bold text-white">
              2. Right-to-Left Awards &amp; Logo Marquee (Hero CTA ke Niche)
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Yahan logo image upload karein ya URL dalein — ye logos &ldquo;Consult Our Strategy Team&rdquo; ke thik niche infinitely right-to-left move karenge.
            </p>
          </div>
          <button
            type="button"
            onClick={addMarqueeItem}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0066FF] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0052CC]"
          >
            <Plus className="h-3.5 w-3.5" /> Add Marquee Logo
          </button>
        </div>

        {/* Live Scrolling Marquee Preview */}
        <div className="marquee-group mb-6 overflow-hidden rounded-xl border border-white/12 bg-black py-4">
          <div className="animate-marquee items-center">
            {[...config.marqueeLogos, ...config.marqueeLogos].map((item, idx) => (
              <div
                key={`${item.id}-preview-${idx}`}
                className="mx-6 flex shrink-0 items-center gap-3"
              >
                {item.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.logoUrl}
                    alt={item.name}
                    className="h-8 w-auto max-w-[140px] object-contain brightness-110"
                  />
                ) : (
                  <div className="flex flex-col leading-tight">
                    <span className="text-sm font-bold tracking-wide text-white">
                      {item.name}
                    </span>
                    {item.subtitle ? (
                      <span className="text-[10px] uppercase tracking-widest text-slate-400">
                        {item.subtitle}
                      </span>
                    ) : null}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {config.marqueeLogos.map((logo, idx) => (
            <div
              key={logo.id}
              className="rounded-2xl border border-white/12 bg-black p-4"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#4d94ff]">
                  Logo #{idx + 1}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Move up"
                    onClick={() => moveMarqueeItem(idx, -1)}
                    className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:text-white"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move down"
                    onClick={() => moveMarqueeItem(idx, 1)}
                    className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:text-white"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Remove logo"
                    onClick={() => removeMarqueeItem(idx)}
                    className="rounded-lg border border-white/10 p-1.5 text-rose-400 hover:border-rose-400/40"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={logo.name}
                  onChange={(e) =>
                    updateMarqueeItem(idx, { name: e.target.value })
                  }
                  placeholder="Brand / Award Name"
                  className="rounded-xl border border-white/15 bg-[#121212] px-3 py-2 text-xs text-white focus:border-[#0066FF] focus:outline-none"
                />
                <input
                  type="text"
                  value={logo.subtitle || ""}
                  onChange={(e) =>
                    updateMarqueeItem(idx, { subtitle: e.target.value })
                  }
                  placeholder="Optional Subtitle (e.g. Fast 50)"
                  className="rounded-xl border border-white/15 bg-[#121212] px-3 py-2 text-xs text-white focus:border-[#0066FF] focus:outline-none"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={logo.logoUrl || ""}
                  onChange={(e) =>
                    updateMarqueeItem(idx, { logoUrl: e.target.value })
                  }
                  placeholder="Logo image URL (PNG/SVG/WebP) or upload ->"
                  className="min-w-0 flex-1 rounded-xl border border-white/15 bg-[#121212] px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:border-[#0066FF] focus:outline-none"
                />
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#0066FF]/40 bg-[#0066FF]/15 px-3 py-2 text-xs font-semibold text-white hover:bg-[#0066FF]/25">
                  {uploadingKey === `marquee-${logo.id}` ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <UploadCloud className="h-3.5 w-3.5 text-[#4d94ff]" />
                  )}
                  Upload
                  <input
                    type="file"
                    accept="image/png,image/svg+xml,image/webp,image/jpeg"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        void uploadFile(
                          file,
                          "logo",
                          `marquee-${logo.id}`,
                          (url) => updateMarqueeItem(idx, { logoUrl: url })
                        );
                      }
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: HERO BOTTOM-RIGHT AI PARTNERS */}
      <section className="rounded-3xl border border-white/12 bg-[#121212] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-[#4d94ff]" />
            <div>
              <h2 className="text-xl font-bold text-white">
                3. Official AI Partners (Hero Bottom-Right)
              </h2>
              <p className="text-xs text-slate-400">
                Hero ke bottom-right mein dikhne wale monochrome white partner logos yahan se manage karein.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={addPartnerItem}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black px-4 py-2 text-xs font-semibold text-white hover:border-[#0066FF]"
          >
            <Plus className="h-3.5 w-3.5" /> Add AI Partner
          </button>
        </div>

        <div className="mb-4 max-w-sm">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Section Uppercase Label
          </label>
          <input
            type="text"
            value={config.aiPartnersLabel}
            onChange={(e) =>
              setConfig((prev) => ({
                ...prev,
                aiPartnersLabel: e.target.value,
              }))
            }
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-black px-3.5 py-2 text-xs text-white focus:border-[#0066FF] focus:outline-none"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {config.aiPartners.map((partner, idx) => (
            <div
              key={partner.id}
              className="flex flex-col gap-3 rounded-2xl border border-white/12 bg-black p-4"
            >
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  value={partner.name}
                  onChange={(e) =>
                    updatePartnerItem(idx, { name: e.target.value })
                  }
                  placeholder="Partner Name (e.g. OpenAI)"
                  className="mr-2 flex-1 rounded-xl border border-white/15 bg-[#121212] px-3 py-2 text-xs font-semibold text-white focus:border-[#0066FF] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => removePartnerItem(idx)}
                  aria-label="Remove partner"
                  className="rounded-lg border border-white/10 p-2 text-rose-400 hover:border-rose-400/40"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={partner.logoUrl || ""}
                  onChange={(e) =>
                    updatePartnerItem(idx, { logoUrl: e.target.value })
                  }
                  placeholder="Optional Partner SVG/PNG Logo URL"
                  className="min-w-0 flex-1 rounded-xl border border-white/15 bg-[#121212] px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:border-[#0066FF] focus:outline-none"
                />
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#0066FF]/40 bg-[#0066FF]/15 px-3 py-2 text-xs font-semibold text-white hover:bg-[#0066FF]/25">
                  {uploadingKey === `partner-${partner.id}` ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <UploadCloud className="h-3.5 w-3.5 text-[#4d94ff]" />
                  )}
                  Upload
                  <input
                    type="file"
                    accept="image/png,image/svg+xml,image/webp,image/jpeg"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        void uploadFile(
                          file,
                          "logo",
                          `partner-${partner.id}`,
                          (url) => updatePartnerItem(idx, { logoUrl: url })
                        );
                      }
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Sticky Save Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/12 bg-[#121212] px-6 py-4">
        <button
          type="button"
          onClick={() => setConfig(DEFAULT_SITE_MEDIA_CONFIG)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Reset to Default Preset
        </button>

        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-[#0052CC] disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Save &amp; Publish Live
        </button>
      </div>
    </div>
  );
}
