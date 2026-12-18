import Image from "next/image";
import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { footerNavPart1, footerNavPart2 } from "@/data/navigation";
import { company } from "@/data/site-content";
import { getMenuProducts, productHref } from "@/data/products";
import { Reveal } from "@/components/animations/Reveal";
import { FooterLink } from "./FooterLink";

const linkCls =
  "inline-flex min-h-8 items-center transition-colors duration-300";

// Links are full white (FooterLink does the same for the nav links); plain text is dimmer.
const contactCls = "text-white/80 transition-colors duration-300";
const contactLinkCls = "text-white";

export function Footer() {
  // Footer shows the flagship machines only; the full list lives on /products/
  const products = getMenuProducts().slice(0, 8);
  return (
    <footer className="relative overflow-hidden bg-indigo-900 text-white">
      <div className="container-x pt-16 pb-10 lg:pt-20">
        <Reveal stagger={0.12} className="space-y-14">
          {/* Contact row: logo, phones / fax / email, address */}
          <div className="grid gap-10 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr] lg:gap-12">
            <div>
              <Image
                src="/images/brand/jb-brothers-logo-white.webp"
                alt="JB Brothers"
                width={220}
                height={45}
                className="h-auto w-[200px]"
              />
              <p className="mt-6 max-w-sm leading-relaxed text-white/70">
                {company.tagline}. Established {company.established}, Ahmedabad, Gujarat, India.
              </p>
            </div>

            {/* All four contact lines share one style (contactCls) and one row height */}
            <ul className="space-y-1">
              {company.mobiles.map((m, i) => (
                <li key={m.href} className="flex min-h-9 items-center gap-3">
                  {i === 0 ? (
                    <Phone aria-hidden="true" className="size-5 shrink-0 text-cyan-300" />
                  ) : (
                    <span aria-hidden="true" className="size-5 shrink-0" />
                  )}
                  <a className={contactLinkCls} href={m.href}>
                    <span className="link-grow">{m.display}</span>
                  </a>
                </li>
              ))}
              <li className="flex min-h-9 items-center gap-3">
                <Printer aria-hidden="true" className="size-5 shrink-0 text-cyan-300" />
                <span className={contactCls}>
                  <span className="sr-only">Fax: </span>
                  {company.fax}
                </span>
              </li>
              <li className="flex min-h-9 items-center gap-3">
                <Mail aria-hidden="true" className="size-5 shrink-0 text-cyan-300" />
                <a className={contactLinkCls} href={`mailto:${company.email}`}>
                  <span className="link-grow">{company.email}</span>
                </a>
              </li>
            </ul>

            <div className="flex items-start gap-3 text-white/80">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-cyan-300" />
              <address className="not-italic leading-relaxed">
                {company.address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                <span className="block">{company.address.region}</span>
              </address>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr]">
            <nav aria-label="Products">
              <h2 className="mb-5 font-display text-sm font-bold tracking-wide text-cyan-300">Products</h2>
              <ul className="text-sm">
                {products.map((p) => (
                  <li key={p.slug}>
                    <FooterLink className={`${linkCls} py-0.5 leading-snug`} href={productHref(p.slug)}>
                      {p.name}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Company">
              <h2 className="mb-5 font-display text-sm font-bold tracking-wide text-cyan-300">Company</h2>
              <ul className="space-y-1.5 text-sm">
                {footerNavPart1.map((l) => (
                  <li key={l.href}>
                    <FooterLink className={linkCls} href={l.href}>
                      {l.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="More">
              <h2 className="mb-5 font-display text-sm font-bold tracking-wide text-cyan-300">Quick Links</h2>
              <ul className="space-y-1.5 text-sm">
                {footerNavPart2.map((l) => (
                  <li key={l.label}>
                    <FooterLink className={linkCls} href={l.href}>
                      {l.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Reveal>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 text-center text-xs text-white/60">
          <p>Copyright {new Date().getFullYear()} by JB Brothers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
