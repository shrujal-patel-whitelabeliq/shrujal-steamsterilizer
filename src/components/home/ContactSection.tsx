import { Mail, MapPin, Phone, Printer, Smartphone } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EnquiryForm } from "@/components/common/EnquiryForm";
import { company } from "@/data/site-content";

const linkCls = "text-indigo-900 transition-colors hover:text-cyan-700";

export function ContactSection() {
  const mapQuery = encodeURIComponent(`${company.address.lines.join(" ")} ${company.address.region}`);
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-blueprint-light relative overflow-hidden bg-white pt-24 lg:pt-36">
      <div aria-hidden="true" className="absolute -left-40 bottom-0 size-[480px] rounded-full bg-brand-cyan/10 blur-[120px]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="Contact Us"
            title="Let’s discuss your requirement"
            intro={<p>Send us an enquiry or reach our Ahmedabad office directly.</p>}
          />

          <Reveal as="ul" stagger={0.1} className="mt-12 space-y-7">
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
            <li className="flex gap-5">
              <IconBox><Phone aria-hidden="true" className="size-5" /></IconBox>
              <div>
                <p className="text-xs font-bold tracking-wide text-cyan-700">Phone</p>
                <a href={company.phone.href} className={`mt-1.5 block ${linkCls}`}>{company.phone.display}</a>
              </div>
            </li>
            <li className="flex gap-5">
              <IconBox><Smartphone aria-hidden="true" className="size-5" /></IconBox>
              <div>
                <p className="text-xs font-bold tracking-wide text-cyan-700">Mobile</p>
                {company.mobiles.map((m) => (
                  <a key={m.href} href={m.href} className={`mt-1.5 block ${linkCls}`}>{m.display}</a>
                ))}
              </div>
            </li>
            <li className="flex gap-5">
              <IconBox><Mail aria-hidden="true" className="size-5" /></IconBox>
              <div>
                <p className="text-xs font-bold tracking-wide text-cyan-700">Email</p>
                <a href={`mailto:${company.email}`} className={`mt-1.5 block ${linkCls}`}>{company.email}</a>
                <a href={`mailto:${company.emailAlt}`} className={`mt-1 block ${linkCls}`}>{company.emailAlt}</a>
              </div>
            </li>
            <li className="flex gap-5">
              <IconBox><Printer aria-hidden="true" className="size-5" /></IconBox>
              <div>
                <p className="text-xs font-bold tracking-wide text-cyan-700">Fax</p>
                <p className="mt-1.5 text-steel-600">{company.fax}</p>
              </div>
            </li>
          </Reveal>
        </div>

        <Reveal variant="up" delay={0.15} className="text-left lg:mt-[43px]">
          <EnquiryForm />
        </Reveal>
      </div>

      <Reveal
        as="div"
        variant="up"
        delay={0.1}
        className="relative mt-14 h-[280px] w-full overflow-hidden border-t border-steel-200 lg:mt-20"
      >
        <iframe
          src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
          title={`Map showing ${company.name}'s location in Ahmedabad`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="size-full border-0 [filter:invert(0.92)_sepia(0.3)_hue-rotate(190deg)_saturate(2.6)_brightness(1)_contrast(0.85)]"
        />
      </Reveal>
    </section>
  );
}

export function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex size-12 shrink-0 items-center justify-center rounded-btn border border-steel-200 bg-steel-50 text-cyan-700">
      {children}
    </span>
  );
}
