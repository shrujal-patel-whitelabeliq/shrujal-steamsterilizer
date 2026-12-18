import type { Metadata } from "next";
import { Handshake, Lightbulb, Scale, type LucideIcon } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { TextBlock } from "@/components/common/TextBlock";
import { ExploreMore } from "@/components/common/ExploreMore";
import { Reveal } from "@/components/animations/Reveal";
import { mission } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Mission",
  description: "The mission of JB Brothers: good corporate culture, moral values, ethics and transparency, and effective solutions for client requirements.",
  alternates: { canonical: "/mission/" },
};

/** One label and icon for each sentence after the first, in the order the text gives them. */
const points: { label: string; icon: LucideIcon }[] = [
  { label: "Our values", icon: Scale },
  { label: "Our direction", icon: Lightbulb },
  { label: "For our clients", icon: Handshake },
];

// The text is two paragraphs of two sentences each: the first sentence becomes the heading,
// the other three get a card each. shortcut: if the wording is ever edited to a different
// number of sentences, the plain paragraphs are shown instead, so no text is dropped.
const [lead, ...rest] = mission.flatMap((p) => p.split(/(?<=\.)\s+/));
const split = rest.length === points.length;

export default function MissionPage() {
  return (
    <>
      <PageHero
        title="Mission"
        eyebrow="Our Mission"
        crumbs={[{ label: "Mission", href: "/mission/" }]}
        image="/images/banners/mission.webp"
      />
      <section aria-label="Mission" className="py-20 lg:py-28">
        <div className="container-x">
          {split ? (
            <>
              <Reveal
                as="h2"
                className="max-w-4xl font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight text-indigo-900"
              >
                {lead}
              </Reveal>
              <Reveal as="ul" stagger={0.1} className="mt-12 grid gap-5 lg:grid-cols-3">
                {rest.map((text, i) => {
                  const { label, icon: Icon } = points[i];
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
            <TextBlock lead paragraphs={mission} className="max-w-4xl" />
          )}
        </div>
      </section>
      <ExploreMore current="/mission/" />
    </>
  );
}
