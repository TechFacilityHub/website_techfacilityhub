const ITEMS = [
  "Centralized Facility Operations",
  "Asset Tracking",
  "Maintenance Workflows",
  "Housekeeping",
  "Compliance Management",
  "Workforce Management",
  "Utility Monitoring",
  "Vendor Management",
  "Digital Checklists",
];

export default function Marquee() {
  return (
    <section className="relative py-8 bg-brand-navy overflow-hidden" aria-label="TF-HUB capabilities" data-testid="marquee-band">
      <div className="flex w-max animate-marquee gap-0 hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center shrink-0" aria-hidden={copy === 1}>
            {ITEMS.map((item) => (
              <span key={`${copy}-${item}`} className="flex items-center gap-8 pr-8">
                <span className="text-sm font-bold uppercase tracking-[0.2em] text-white/70 whitespace-nowrap">{item}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gradient" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
