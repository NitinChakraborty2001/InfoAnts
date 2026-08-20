const items = [
  "Artificial Intelligence",
  "Machine Learning",
  "Web Applications",
  "Mobile Applications",
  "E-Learning Content",
];

export function CapabilityStrip() {
  return (
    <section aria-label="Capabilities" className="border-y border-border bg-surface-2/40">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6 py-7">
        {items.map((item) => (
          <span
            key={item}
            className="font-display text-xs tracking-[0.22em] text-muted-foreground uppercase md:text-sm"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
