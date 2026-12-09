export function MarqueeRibbon({
  items,
  reverse = false,
}: {
  items: readonly string[];
  reverse?: boolean;
}) {
  const repeated = [...items, ...items];

  return (
    <div className="marquee-group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className={reverse ? "animate-marquee-reverse" : "animate-marquee"}>
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="mx-2.5 flex shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-[#0a0e17] px-5 py-2.5 text-xs font-semibold tracking-wide text-slate-200 transition hover:border-[#146ef5]/60 hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#146ef5]" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
