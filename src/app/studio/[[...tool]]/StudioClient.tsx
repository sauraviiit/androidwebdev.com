"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

const EmbeddedStudio = dynamic(
  async () => {
    const [{ NextStudio }, configModule] = await Promise.all([
      import("next-sanity/studio"),
      import("../../../../sanity.config"),
    ]);
    return function StudioRunner() {
      return <NextStudio config={configModule.default} />;
    };
  },
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-300">
        Loading Sanity Studio...
      </div>
    ),
  }
);

export function StudioClient({ configured }: { configured: boolean }) {
  if (!configured) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
        <div className="max-w-lg rounded-2xl border border-slate-800 bg-slate-900/80 p-8">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Sanity CMS Setup
          </p>
          <h1 className="mt-2 text-2xl font-bold">Connect your Sanity Project</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Add <code className="rounded bg-slate-800 px-1.5 py-0.5 text-emerald-300">NEXT_PUBLIC_SANITY_PROJECT_ID</code>{" "}
            and <code className="rounded bg-slate-800 px-1.5 py-0.5 text-emerald-300">SANITY_REVALIDATE_SECRET</code>{" "}
            in your environment variables to activate the embedded Studio at{" "}
            <code className="rounded bg-slate-800 px-1.5 py-0.5">/studio</code>.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-xl bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-300"
          >
            Back to Homepage
          </Link>
        </div>
      </main>
    );
  }

  return <EmbeddedStudio />;
}
