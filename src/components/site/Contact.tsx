import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { Reveal } from "./Reveal";

export function Contact() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nCompany: ${company}\n\n${message}`);
    window.location.href = `mailto:info@infoants.co.in?subject=${subject}&body=${body}`;
  };

  const fieldClass =
    "w-full rounded-xl border border-border bg-surface-2/60 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none";

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-border py-28 md:py-36"
    >
      <div className="glow-orb left-1/4 top-10 h-96 w-[24rem] bg-primary" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="font-display text-xs tracking-[0.22em] text-muted-foreground uppercase">
              Contact
            </p>
            <h2 className="mt-5 text-4xl font-semibold text-foreground md:text-6xl">
              Let&apos;s build something <span className="text-gradient">intelligent</span>.
            </h2>

            <ul className="mt-12 space-y-6">
              <li>
                <a
                  href="tel:+919810502599"
                  className="group flex items-start gap-4 text-foreground"
                >
                  <Phone className="mt-1 h-5 w-5 text-primary" />
                  <span className="text-lg transition-colors group-hover:text-primary">
                    +91 98105 02599
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@infoants.co.in"
                  className="group flex items-start gap-4 text-foreground"
                >
                  <Mail className="mt-1 h-5 w-5 text-primary" />
                  <span className="text-lg transition-colors group-hover:text-primary">
                    info@infoants.co.in
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 text-primary" />
                <address className="text-lg not-italic text-muted-foreground">
                  C919, Noida One, B-8, Sector 62,
                  <br />
                  Noida - 201309, India.
                </address>
              </li>
              <li>
                <a
                  href="https://g.co/kgs/uX1Pa9o"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  View Our Google Business Profile
                  <ExternalLink className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="glass-panel space-y-4 rounded-3xl p-7 md:p-10">
              <div>
                <label htmlFor="name" className="text-sm text-muted-foreground">
                  Name
                </label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Enter Your Name Here."
                  className={`mt-2 ${fieldClass}`}
                />
              </div>
              <div>
                <label htmlFor="company" className="text-sm text-muted-foreground">
                  Company
                </label>
                <input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Enter Your Company Name Here."
                  className={`mt-2 ${fieldClass}`}
                />
              </div>
              <div>
                <label htmlFor="message" className="text-sm text-muted-foreground">
                  What Can We Build For You?
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  placeholder="Tell Us About Your Project."
                  className={`mt-2 resize-none ${fieldClass}`}
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground shadow-(--shadow-glow) transition-transform hover:-translate-y-0.5"
              >
                Send Enquiry
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
