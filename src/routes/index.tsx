import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { Hero } from "@/components/site/Hero";
import { CapabilityStrip } from "@/components/site/CapabilityStrip";
import { Services } from "@/components/site/Services";
import { AiSection } from "@/components/site/AiSection";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { SiteFooter } from "@/components/site/SiteFooter";

const title = "InfoAnts — AI & Software Consultancy for Global Businesses";
const description =
  "InfoAnts builds AI and machine learning powered web applications, mobile applications and e-learning content for businesses worldwide! Based in Noida, India.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "InfoAnts",
  description,
  url: "https://infoants.co.in",
  telephone: "+919810502599",
  email: "info@infoants.co.in",
  founder: { "@type": "Person", name: "Meenakshi Kaul", jobTitle: "Founder & CEO" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "C919, Noida One, B-8, Sector 62",
    addressLocality: "Noida",
    postalCode: "201309",
    addressCountry: "IN",
  },
  sameAs: ["https://g.co/kgs/uX1Pa9o"],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://infoants.co.in" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <Hero />
        <CapabilityStrip />
        <Services />
        <AiSection />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
