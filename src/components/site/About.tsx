import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="font-display text-xs tracking-[0.22em] text-muted-foreground uppercase">
              About InfoAnts
            </p>
            <h2 className="mt-5 text-4xl font-semibold text-foreground md:text-5xl">
              A bunch of innovative minds whose passion outcrosses the age bar.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              InfoAnts is a technology consultancy providing consultancy and
              software services to businesses worldwide, specializing in
              artificial intelligence and machine learning. We deliver a result
              that marks the difference between service and professionalism.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-panel rounded-3xl p-9 md:p-12">
              <span className="font-display text-5xl font-semibold text-gradient">
                MK
              </span>
              <h3 className="mt-8 text-2xl font-semibold text-foreground">
                Meenakshi Kaul
              </h3>
              <p className="mt-1 text-sm tracking-[0.16em] text-primary uppercase">
                Founder &amp; CEO
              </p>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                “We build technology the way it should be built — modern,
                thoughtful and shaped entirely around the business it serves.”
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}