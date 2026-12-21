import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { footerNavPart1, footerNavPart2 } from "@/data/navigation";
import { company } from "@/data/site-content";
import { getMenuProducts, productHref } from "@/data/products";
import { Reveal } from "@/components/animations/Reveal";
import { FooterLink } from "./FooterLink";

const linkCls = "inline-flex min-h-8 items-center transition-colors duration-300";

/** Small cyan heading above each list, and above the phone numbers. */
const headCls = "mb-5 font-display text-sm font-bold tracking-wide text-cyan-300";

export function Footer() {
  // Footer shows the flagship machines only; the full list lives on /products/
  const products = getMenuProducts().slice(0, 8);
  const address = [...company.address.lines, company.address.region].join(" ");

  return (
    <footer id="site-footer" tabIndex={-1} className="relative overflow-hidden bg-indigo-900 text-white outline-none">
      {/* Phone numbers lead: the quickest way to reach a manufacturer is to call it */}
      <div className="container-x pt-16 lg:pt-20">
        <Reveal className="flex flex-col gap-10 border-b border-white/10 pb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div>
            <h2 className={headCls}>Speak to us</h2>
            <ul className="flex flex-col gap-6 sm:flex-row sm:gap-12 lg:gap-14">
              {company.mobiles.map((m) => (
                <li key={m.href}>
                  <a href={m.href} className="group inline-block">
                    <span className="block font-display text-2xl font-extrabold tracking-tight md:text-3xl">
                      {m.display}
                    </span>
                    {/* Accent grows to the full width of the number on hover */}
                    <span
                      aria-hidden="true"
                      className="mt-3 block h-[3px] w-14 bg-cyan-500 transition-[width] duration-500 ease-[var(--ease-out-expo)] group-hover:w-full group-focus-visible:w-full"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={`mailto:${company.email}`}
            className="group inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-btn border border-white/30 px-6 py-3.5 font-bold transition-colors duration-300 hover:border-cyan-300 hover:bg-white/5 lg:self-auto"
          >
            {company.email}
            <ArrowRight
              aria-hidden="true"
              className="size-4 shrink-0 transition-[translate] duration-300 group-hover:translate-x-1"
            />
          </a>
        </Reveal>
      </div>

      {/* Brand and link columns */}
      <div className="container-x py-14">
        <Reveal stagger={0.12} className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.4fr_1fr_1fr] lg:gap-12">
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

          <nav aria-label="Products">
            <h2 className={headCls}>Products</h2>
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
            <h2 className={headCls}>Company</h2>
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
            <h2 className={headCls}>Quick Links</h2>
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
        </Reveal>
      </div>

      {/* Address, fax and copyright share the bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center gap-3 py-6 text-center text-xs text-white/60 lg:flex-row lg:justify-between lg:gap-8 lg:text-left">
          <address className="not-italic leading-relaxed">{address}</address>
          <p className="shrink-0">Fax {company.fax}</p>
          <p className="shrink-0">Copyright {new Date().getFullYear()} by JB Brothers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
