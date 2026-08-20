import { Reveal } from "./Reveal";
import mobileImg from "@/assets/service-mobile.jpg";
import elearningImg from "@/assets/service-elearning.jpg";
import webImg from "@/assets/service-web.jpg";

const services = [
  {
    index: "01",
    title: "Mobile Applications",
    copy: "We have expertise in Python, Flutter, React Native and Swift, and develop the best-designed mobile applications for iOS and Android.",
    tags: ["Python", "Flutter", "React Native", "Swift"],
    image: mobileImg,
    alt: "Dark-mode mobile application interfaces layered in 3D perspective",
  },
  {
    index: "02",
    title: "E-Learning Content",
    copy: "We specialize in innovative and futuristic digital learning and design services, comprising a 360-degree design approach from concept to delivery.",
    tags: ["Instructional Design", "Interactive Modules", "360° Approach"],
    image: elearningImg,
    alt: "Glass panels showing digital learning modules and progress rings",
  },
  {
    index: "03",
    title: "Web Applications",
    copy: "Our expertise is in providing value-added, cost-effective and quality web applications, engineered with modern tools and techniques.",
    tags: ["Product Engineering", "Cloud", "Modern Web"],
    image: webImg,
    alt: "Dark-mode web application dashboard with charts and data panels",
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="font-display text-xs tracking-[0.22em] text-muted-foreground uppercase">
            Our Services
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-semibold text-foreground md:text-6xl">
            Three practices, one standard of craft.
          </h2>
        </Reveal>
      </div>

      <div className="mt-20 space-y-24 md:space-y-32">
        {services.map((service, i) => (
          <div key={service.title} className="mx-auto max-w-7xl px-6">
            <div
              className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
                i % 2 === 1 ? "lg:[&>figure]:order-first" : ""
              }`}
            >
              <Reveal>
                <span className="font-display text-sm text-primary">{service.index}</span>
                <h3 className="mt-4 text-3xl font-semibold text-foreground md:text-5xl">
                  {service.title}
                </h3>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  {service.copy}
                </p>
                <ul className="mt-8 flex flex-wrap gap-2.5">
                  {service.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border bg-surface-2/60 px-4 py-1.5 text-sm text-foreground/85"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <figure className="relative">
                <div className="glow-orb inset-x-8 top-10 h-56 bg-primary" />
                <Reveal delay={0.1}>
                  <img
                    src={service.image}
                    alt={service.alt}
                    width={1200}
                    height={912}
                    loading="lazy"
                    className="relative w-full rounded-3xl border border-border object-cover"
                  />
                </Reveal>
              </figure>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
