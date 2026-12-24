import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EnquiryForm } from "@/components/common/EnquiryForm";
import { IconBox } from "@/components/home/ContactSection";
import { company } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Share your feedback with JB Brothers, Ahmedabad.",
  alternates: { canonical: "/feedback/" },
};

export default function FeedbackPage() {
  const mapQuery = encodeURIComponent(`${company.address.lines.join(" ")} ${company.address.region}`);
  return (
    <>
      <PageHero
        title="Feedback"
        eyebrow="We value your feedback"
        crumbs={[{ label: "Feedback", href: "/feedback/" }]}
        image="/images/banners/feedback.webp"
      />
      <section aria-labelledby="feedback-title" className="bg-blueprint-light relative overflow-hidden bg-white py-24 lg:py-36">
        <div aria-hidden="true" className="absolute -left-40 bottom-0 size-[480px] rounded-full bg-brand-cyan/10 blur-[120px]" />
        <div className="container-x relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading
              id="feedback-title"
              eyebrow="Feedback"
              title="Tell us what you think"
              intro={<p>Your experience helps us improve — share it with our Ahmedabad office.</p>}
            />
            <Reveal as="ul" className="mt-12">
              <li className="flex gap-5">
                <IconBox><MapPin aria-hidden="true" className="size-5" /></IconBox>
                <div>
                  <p className="text-xs font-bold tracking-wide text-cyan-700">Our Location</p>
                  <address className="mt-1.5 not-italic leading-relaxed text-steel-600">
                    {company.address.lines.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                    <span className="block">{company.address.region}</span>
                  </address>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm font-bold text-cyan-700 underline underline-offset-4 hover:text-indigo-900"
                  >
                    Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </li>
            </Reveal>
          </div>
          <Reveal variant="up" delay={0.15} className="text-left lg:mt-[43px]">
            <EnquiryForm variant="feedback" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
