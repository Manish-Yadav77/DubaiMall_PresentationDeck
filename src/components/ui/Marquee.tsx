interface MarqueeProps {
  items: string[];
  separator?: string;
}

export function Marquee({
  items,
  separator = "•",
}: MarqueeProps) {
  const content = [...items, ...items]
    .join(` ${separator} `);

  return (
    <div className="relative overflow-hidden py-4 md:py-5 border-y border-white/5 bg-black/20">
      {/* Left fade */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-linear-to-r from-bg-primary to-transparent" />

      {/* Right fade */}
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-linear-to-l from-bg-primary to-transparent" />

      <div className="flex w-max animate-marquee">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="flex shrink-0 items-center"
          >
            <span className="px-12 text-xs md:text-2xl uppercase tracking-[0.28rem] text-white/35 whitespace-nowrap">
              {content}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}