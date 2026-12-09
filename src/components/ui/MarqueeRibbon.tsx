export function MarqueeRibbon({
  items,
  reverse = false,
  variant = "pills",
}: {
  items: readonly string[];
  reverse?: boolean;
  variant?: "pills" | "tiles";
}) {
  const repeated = [...items, ...items];

  return (
    <div className="marquee-group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className={reverse ? "animate-marquee-reverse" : "animate-marquee"}>
        {repeated.map((item, idx) =>
          variant === "tiles" ? (
            <div
              key={`${item}-${idx}`}
              className="mx-2.5 flex h-[90px] w-[140px] shrink-0 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#121212] px-3 text-center transition hover:border-[#0066FF]/60"
            >
              <span className="mb-1.5 h-1.5 w-1.5 rounded-full bg-[#0066FF]" />
              <span className="text-xs font-semibold leading-tight text-slate-100">
                {item}
              </span>
            </div>
          ) : (
            <div
              key={`${item}-${idx}`}
              className="mx-2.5 flex shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-[#121212] px-5 py-2.5 text-xs font-semibold tracking-wide text-slate-200 transition hover:border-[#0066FF]/60 hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0066FF]" />
              <span>{item}</span>
            </div>
          )
        )}
      </div>
    </div>
  );
}
