import type { Metadata } from "next";
import { Cog, Flag, ShieldCheck, type LucideIcon } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { TextBlock } from "@/components/common/TextBlock";
import { ExploreMore } from "@/components/common/ExploreMore";
import { Reveal } from "@/components/animations/Reveal";
import { management } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Management",
  description:
    "Management at JB Brothers: technical support and quality products for international and Indian markets, with a total quality management programme.",
  alternates: { canonical: "/management/" },
};

/** One label and icon for each sentence after the first, in the order the text gives them. */
const points: { label: string; icon: LucideIcon }[] = [
  { label: "Our focus", icon: Cog },
  { label: "Our aim", icon: Flag },
  { label: "Quality", icon: ShieldCheck },
];

// The text is one paragraph of four sentences: the first becomes the heading, the rest
// get a card each. shortcut: if the wording is ever edited to a different number of
// sentences, the plain paragraph is shown instead, so no text is dropped.
const [lead, ...rest] = management.split(/(?<=\.)\s+/);
const split = rest.length === points.length;

export default function ManagementPage() {
  return (
    <>
      <PageHero
        title="Management"
        eyebrow="Our Management"
        crumbs={[{ label: "Management", href: "/management/" }]}
        image="/images/banners/managment.webp"
      />
      <section aria-label="Management" className="py-20 lg:py-28">
        <div className="container-x">
          {split ? (
            <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
              <Reveal
                as="h2"
                className="font-display text-[clamp(1.8rem,3.4vw,2.75rem)] font-bold leading-tight text-indigo-900"
              >
                {lead}
              </Reveal>
              <Reveal as="ul" stagger={0.1} className="space-y-5">
                {rest.map((text, i) => {
                  const { label, icon: Icon } = points[i];
                  return (
                    <li key={label} className="flex flex-col gap-4 rounded-2xl border border-cyan-500/15 bg-steel-50 p-6 sm:flex-row sm:gap-5 sm:p-7">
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
            </div>
          ) : (
            <TextBlock lead paragraphs={[management]} className="max-w-4xl" />
          )}
        </div>
      </section>
      <ExploreMore current="/management/" />
    </>
  );
}
