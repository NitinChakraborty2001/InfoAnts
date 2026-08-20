import { Reveal } from "./Reveal";

const points = [
  {
    title: "AI Into Existing Systems!",
    copy: "We add the power of artificial intelligence to the applications and operations you already run without rebuilding from scratch.",
  },
  {
    title: "Machine Learning That Ships!",
    copy: "Models designed around your data and workflows, taken from experiment to production with measurable outcomes.",
  },
  {
    title: "Tailored, Never Templated!",
    copy: "Our designs are uniquely tailored with the most updated technologies, built around individual needs and preferences.",
  },
];

export function AiSection() {
  return (
    <section
      id="ai"
      className="relative overflow-hidden border-y border-border bg-surface-2/40 py-28 md:py-36"
    >
      <div className="glow-orb right-[-8%] top-0 h-96 w-[24rem] bg-depth" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <Reveal>
            <p className="font-display text-xs tracking-[0.22em] text-muted-foreground uppercase">
              Artificial Intelligence
            </p>
            <h2 className="mt-5 text-4xl font-semibold text-foreground md:text-5xl">
              Consultancy that turns intelligence into advantage.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              InfoAnts assists companies by developing technology solutions with modern tools and
              techniques, and by enhancing existing applications and operations with AI.
            </p>
          </Reveal>

          <div className="grid gap-5">
            {points.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.08}>
                <article className="glass-panel rounded-2xl p-7 md:p-8">
                  <h3 className="text-xl font-semibold text-foreground">{point.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{point.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
