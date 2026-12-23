import type { Metadata } from "next";
import { Cog, Flag, Handshake, Lightbulb, Scale, ShieldCheck, type LucideIcon } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { TextBlock } from "@/components/common/TextBlock";
import { Reveal } from "@/components/animations/Reveal";
import { mission, management } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How JB Brothers works: good corporate culture, moral values, ethics and transparency, and a management team focused on technical support and quality for international and Indian markets.",
  alternates: { canonical: "/our-approach/" },
};

/** One label and icon for each sentence after the first, in the order the text gives them. */
const missionPoints: { label: string; icon: LucideIcon }[] = [
  { label: "Our values", icon: Scale },
  { label: "Our direction", icon: Lightbulb },
  { label: "For our clients", icon: Handshake },
];

const managementPoints: { label: string; icon: LucideIcon }[] = [
  { label: "Our focus", icon: Cog },
  { label: "Our aim", icon: Flag },
  { label: "Quality", icon: ShieldCheck },
];

// Same shortcut as the pages this replaces: the first sentence of each text becomes
// the heading, the rest get a card each — unless the wording changes sentence count,
// in which case the plain paragraph(s) are shown instead so no text is dropped.
const [missionLead, ...missionRest] = mission.flatMap((p) => p.split(/(?<=\.)\s+/));
const missionSplit = missionRest.length === missionPoints.length;

const [managementLead, ...managementRest] = management.split(/(?<=\.)\s+/);
const managementSplit = managementRest.length === managementPoints.length;

export default function OurApproachPage() {
  return (
    <>
      <PageHero
        title="Our Approach"
        eyebrow="Mission & Management"
        crumbs={[{ label: "Our Approach", href: "/our-approach/" }]}
        image="/images/banners/mission.webp"
      />

      <section aria-label="Mission" className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal as="p" variant="fade" className="eyebrow text-cyan-700">
            Our Mission
          </Reveal>
          {missionSplit ? (
            <>
              <Reveal
                as="h2"
                className="mt-4 max-w-4xl font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight text-indigo-900"
              >
                {missionLead}
              </Reveal>
              <Reveal as="ul" stagger={0.1} className="mt-12 grid gap-5 lg:grid-cols-3">
                {missionRest.map((text, i) => {
                  const { label, icon: Icon } = missionPoints[i];
                  return (
                    <li
                      key={label}
                      className="flex flex-col gap-4 rounded-2xl border border-cyan-500/15 bg-steel-50 p-6 sm:flex-row sm:gap-5 sm:p-7 lg:flex-col lg:gap-4"
                    >
                      <span className="grid size-13 shrink-0 place-items-center rounded-full bg-cyan-100 text-cyan-700">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-bold text-indigo-900">{label}</h3>
                        <p className="mt-2 text-lg leading-relaxed text-steel-600">{text}</p>
                      </div>
                    </li>
                  );
                })}
              </Reveal>
            </>
          ) : (
            <TextBlock lead paragraphs={mission} className="mt-4 max-w-4xl" />
          )}
        </div>
      </section>

      <section aria-label="Management" className="bg-steel-50 py-20 lg:py-28">
        <div className="container-x">
          <Reveal as="p" variant="fade" className="eyebrow text-cyan-700">
            Our Management
          </Reveal>
          {managementSplit ? (
            <>
              <Reveal
                as="h2"
                className="mt-4 max-w-4xl font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight text-indigo-900"
              >
                {managementLead}
              </Reveal>
              <Reveal as="ul" stagger={0.1} className="mt-12 grid gap-5 lg:grid-cols-3">
                {managementRest.map((text, i) => {
                  const { label, icon: Icon } = managementPoints[i];
                  return (
                    <li
                      key={label}
                      className="flex flex-col gap-4 rounded-2xl border border-cyan-500/15 bg-white p-6 sm:flex-row sm:gap-5 sm:p-7 lg:flex-col lg:gap-4"
                    >
                      <span className="grid size-13 shrink-0 place-items-center rounded-full bg-cyan-100 text-cyan-700">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-bold text-indigo-900">{label}</h3>
                        <p className="mt-2 text-lg leading-relaxed text-steel-600">{text}</p>
                      </div>
                    </li>
                  );
                })}
              </Reveal>
            </>
          ) : (
            <TextBlock lead paragraphs={[management]} className="mt-4 max-w-4xl" />
          )}
        </div>
      </section>
    </>
  );
}
