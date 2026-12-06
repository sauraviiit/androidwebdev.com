import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#070b14] px-6 text-center text-slate-100">
      <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
        404 Error
      </p>
      <h1 className="mt-2 bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-5xl font-extrabold text-transparent sm:text-6xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-400">
        The route you requested does not exist on androidwebdev.com.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
      >
        Back to Home
      </Link>
    </main>
  );
}
