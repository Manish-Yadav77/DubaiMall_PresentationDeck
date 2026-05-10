interface MarqueeProps {
  items: string[];
  speed?: number;
  separator?: string;
}

export function Marquee({ items, separator = "✦" }: MarqueeProps) {
  const content = items.join(` ${separator} `) + ` ${separator} `;

  return (
    <div className="overflow-hidden py-6 border-y border-white/5">
      <div className="flex whitespace-nowrap animate-marquee">
        <span className="text-2xl md:text-3xl font-display text-white/20 tracking-wider px-4">
          {content}
        </span>
        <span className="text-2xl md:text-3xl font-display text-white/20 tracking-wider px-4">
          {content}
        </span>
      </div>
    </div>
  );
}
