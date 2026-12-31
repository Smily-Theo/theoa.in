import { portfolio } from "@/data/portfolio";

export function Marquee() {
  const items = portfolio.marqueeTech;

  return (
    <div
      aria-label="Technologies"
      className="marquee-wrapper relative w-full overflow-hidden border-y border-border bg-surface/40 py-4"
    >
      <div className="animate-marquee flex items-center">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center"
          >
            {items.map((tech) => (
              <div key={`${dupIndex}-${tech}`} className="flex items-center">
                <span className="px-6 font-mono text-xs uppercase tracking-[0.22em] text-text-secondary transition-colors duration-200 hover:text-accent">
                  {tech}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-border"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
