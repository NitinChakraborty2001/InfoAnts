import heroNetwork from "@/assets/hero-network.jpg";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      <img
        src={heroNetwork}
        alt="Abstract neural network of glowing indigo nodes representing artificial intelligence"
        width={1600}
        height={1200}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_25%,transparent_5%,var(--background)_78%)]" />
      <div className="glow-orb left-[-10%] top-1/3 h-104 w-104 bg-primary" />

      <div className="relative mx-auto w-full max-w-7xl px-6">
        <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/60 px-4 py-1.5 text-xs tracking-[0.18em] text-muted-foreground uppercase">
          AI &amp; Machine Learning Consultancy
        </p>

        <h1 className="animate-fade-up mt-8 max-w-4xl text-5xl leading-[0.95] font-semibold text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
          Intelligent software,
          <br />
          <span className="text-gradient">built for businesses</span>
          <br />
          across the globe.
        </h1>

        <p className="animate-fade-up mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          InfoAnts is a technology consultancy that designs, builds and modernises software with
          artificial intelligence at its core — tailored to the individual needs of every customer.
        </p>

        <div className="animate-fade-up mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground shadow-(--shadow-glow) transition-transform hover:-translate-y-0.5"
          >
            Start A Conversation
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
