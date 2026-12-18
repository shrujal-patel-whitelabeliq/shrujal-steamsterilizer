"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Scroll story: the flow diagram stays pinned on the left while each step on the
 * right lights up its zone on the diagram as it crosses the middle of the screen.
 * `top`/`height` are percentages of the diagram, placing each marker over its stage.
 */
const steps = [
  {
    stage: "Hopper",
    title: "Load and weigh",
    text: "The hopper with load cell weighs each batch into the sterilizer.",
    top: "1.5%",
    height: "12.5%",
  },
  {
    stage: "Sterilizer",
    title: "Pre-heat and sterilize",
    text: "Steam is applied while a stirrer keeps the product moving for even treatment.",
    top: "14%",
    height: "26%",
  },
  {
    stage: "Vacuum cooler",
    title: "Cool under vacuum",
    text: "The product cooler with stirrer removes heat and moisture.",
    top: "40.5%",
    height: "27%",
  },
  {
    stage: "Clean room",
    title: "Discharge clean",
    text: "Sterile product drops into containers inside a clean room, ready to pack.",
    top: "68%",
    height: "30.5%",
  },
];

export function ProcessSection() {
  const scope = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(
    () => {
      stepRefs.current.forEach((step, i) => {
        if (!step) return;
        ScrollTrigger.create({
          trigger: step,
          start: "top 62%",
          end: "bottom 62%",
          onToggle: (self) => setActive((prev) => (self.isActive ? i : prev === i ? null : prev)),
        });
      });
    },
    { scope },
  );

  // Blueprint grid on grey: a drafting-table ground for the flow diagram, and it keeps this
  // section distinct from the plain white About section above it.
  return (
    <section id="process" aria-labelledby="process-title" className="bg-blueprint-light bg-steel-50 py-20 lg:py-28">
      <div ref={scope} className="container-x">
        {/* Heading left, lead right */}
        <div className="mb-14 grid items-end gap-6 border-b border-steel-200 pb-10 lg:grid-cols-2 lg:gap-20">
          <SectionHeading id="process-title" eyebrow="The process" title="How steam sterilization works" />
          <Reveal as="p" className="max-w-[460px] text-lg leading-relaxed text-steel-600 lg:justify-self-end">
            Four stages, from the hopper to the clean room. Scroll through each one and follow it on the diagram.
          </Reveal>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          {/* Pinned diagram */}
          <div className="sticky top-20 z-[2] flex h-[44svh] flex-col border border-steel-200 bg-white lg:top-28 lg:z-auto lg:h-[min(calc(100svh-150px),820px)]">
            <div className="relative m-5 aspect-[981/2102] min-h-0 flex-1 self-center">
              <Image
                src="/images/process/steam-sterilizer-flow-diagram.webp"
                alt="Sterilizer flow diagram: hopper, pre-heating sterilizer, vacuum cooler and clean room"
                fill
                sizes="(min-width: 1024px) 420px, 60vw"
                className="object-contain"
              />
              {steps.map((step, i) => (
                <div
                  key={step.stage}
                  aria-hidden="true"
                  data-active={active === i}
                  style={{ top: step.top, height: step.height }}
                  className="group/zone absolute -left-[6%] -right-[6%] border-2 border-transparent transition-[border-color,background-color] duration-[400ms] data-[active=true]:border-cyan-500 data-[active=true]:bg-cyan-500/10"
                >
                  {/* Tailwind v4 scales with the `scale` property, so the transition must name it */}
                  <span className="absolute -left-0.5 -top-0.5 grid size-7 origin-top-left place-items-center bg-indigo-950 font-display text-xs font-bold text-white transition-[scale,background-color] duration-300 group-data-[active=true]/zone:scale-110 group-data-[active=true]/zone:bg-cyan-500 lg:size-9 lg:text-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Steps */}
          <ol className="border-t border-steel-200">
            {steps.map((step, i) => (
              <li
                key={step.stage}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                data-active={active === i}
                className="group/step relative grid grid-cols-1 items-center gap-2 border-b border-steel-200 py-10 before:absolute before:-top-px before:left-0 before:h-[3px] before:w-full before:origin-left before:scale-x-0 before:bg-cyan-500 before:transition-[scale] before:duration-[600ms] before:ease-[cubic-bezier(.7,0,.2,1)] before:content-[''] data-[active=true]:before:scale-x-100 sm:grid-cols-[auto_1fr] sm:gap-8 lg:min-h-[30vh]"
              >
                <p className="flex flex-col font-display text-[2.5rem] font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-steel-200)] transition-[color,-webkit-text-stroke-color] duration-[400ms] group-data-[active=true]/step:text-cyan-700 group-data-[active=true]/step:[-webkit-text-stroke-color:var(--color-cyan-700)] lg:text-[clamp(3.5rem,6vw,6.875rem)]">
                  <span className="mb-2 block text-sm font-semibold uppercase leading-tight tracking-[0.12em] text-steel-600 [-webkit-text-stroke:0] transition-colors duration-[400ms] group-data-[active=true]/step:text-cyan-700">
                    Stage
                  </span>
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div className="opacity-40 transition-[opacity,translate] duration-[400ms] group-data-[active=true]/step:translate-x-0 group-data-[active=true]/step:opacity-100 sm:-translate-x-2.5">
                  <span className="mb-2.5 block text-sm font-semibold capitalize tracking-[0.12em] text-cyan-700">
                    {step.stage}
                  </span>
                  <h3 className="mb-2.5 font-display text-2xl font-bold text-indigo-900 lg:text-3xl">{step.title}</h3>
                  <p className="max-w-[460px] text-lg leading-relaxed text-steel-600">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
