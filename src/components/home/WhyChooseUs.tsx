import { Award, Factory, Medal, Microscope } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { about, company } from "@/data/site-content";

/** Reasons are restatements of verified facts from About Us, Quality and R&D pages. */
const reasons = [
  {
    icon: Factory,
    title: `Manufacturing since ${company.established}`,
    text: `Founded by ${company.founder} in Ahmedabad — the former Manchester of India.`,
  },
  {
    icon: Medal,
    title: "Award-winning engineering",
    text: about.achievements[0],
  },
  {
    icon: Award,
    title: "Recognised by industry",
    text: about.achievements[1],
  },
  {
    icon: Microscope,
    title: "Constant R&D",
    text: "Consistent Research and Development has lead to the creation of new products and have also ensured improvements in the existing products.",
  },
];

export function WhyChooseUs() {
  // Pale brand blue, so this reads as its own band between the grey process section and the dark MD's desk
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden bg-cyan-100 py-24 lg:py-36">
      <div className="container-x">
        <SectionHeading
          id="why-title"
          align="center"
          eyebrow="Why Choose Us"
          title="Decades of trust in every machine"
          className="mx-auto"
        />

        {/* The grey container (the 1px card dividers) fades in with the cards: otherwise it shows as an
            empty grey block while the cards wait for their reveal trigger. */}
        <Reveal variant="fade" className="mt-16">
          <Reveal as="ul" stagger={0.1} className="grid gap-px overflow-hidden rounded-btn bg-steel-200 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <li key={r.title} className="group relative bg-white p-8 transition-colors duration-500 hover:bg-indigo-900 lg:p-10">
                <r.icon
                  aria-hidden="true"
                  className="size-10 text-brand-cyan transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:scale-110"
                  strokeWidth={1.5}
                />
                <h3 className="mt-8 font-display text-xl font-bold text-indigo-900 transition-colors duration-500 group-hover:text-white">
                  {r.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-steel-600 transition-colors duration-500 group-hover:text-white/75">
                  {r.text}
                </p>
              </li>
            ))}
          </Reveal>
        </Reveal>
      </div>
    </section>
  );
}
