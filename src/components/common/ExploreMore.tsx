import {
  ArrowUpRight,
  Briefcase,
  Eye,
  Factory,
  FlaskConical,
  Globe,
  Info,
  ShieldCheck,
  Target,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import { AppLink as Link } from "@/components/common/AppLink";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/common/Button";
import { company } from "@/data/site-content";

const companyPages: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "About Us", href: "/about-us/", icon: Info },
  { label: "MD's Desk", href: "/mds-desk/", icon: User },
  { label: "Vision", href: "/vision/", icon: Eye },
  { label: "Mission", href: "/mission/", icon: Target },
  { label: "Quality", href: "/quality/", icon: ShieldCheck },
  { label: "Management", href: "/management/", icon: Briefcase },
  { label: "R & D", href: "/r-d/", icon: FlaskConical },
  { label: "Export", href: "/export/", icon: Globe },
  { label: "Our Clients", href: "/our-clients/", icon: Users },
  { label: "Infrastructure", href: "/infrastructure/", icon: Factory },
];

/** Cross-links between company pages + contact CTA. Shown at the bottom of company pages. */
export function ExploreMore({ current }: { current: string }) {
  const links = companyPages.filter((p) => p.href !== current);
  return (
    <section aria-labelledby="explore-title" className="bg-cyan-100 py-20 lg:py-24">
      <div className="container-x">
        <div className="text-center">
          <Reveal as="p" variant="fade" className="eyebrow text-cyan-700">
            Explore JB Brothers
          </Reveal>
          <Reveal as="h2" id="explore-title" className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.75rem)] font-bold text-indigo-900">
            Learn more about our company
          </Reveal>
          <Reveal className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/products/">View Products</Button>
            <Button href="/contact/" variant="outline">
              Contact Us
            </Button>
          </Reveal>
        </div>
        <Reveal as="ul" stagger={0.05} className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {links.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                // Tailwind v4 lifts with `translate`, so that is what must transition. The `before:` strip is
                // as tall as the lift: it keeps the pointer over the card at the bottom edge (no hover flicker).
                className="group relative flex h-full flex-col gap-8 rounded-2xl border border-cyan-500/15 bg-white p-7 transition-[translate,box-shadow,border-color] duration-500 ease-[var(--ease-out-expo)] before:absolute before:inset-x-0 before:top-full before:h-2 before:content-[''] hover:-translate-y-1 hover:border-cyan-500 hover:shadow-[0_14px_30px_-12px_rgb(0_113_155/0.35)] focus-visible:-translate-y-1 focus-visible:border-cyan-500"
              >
                <span className="flex items-start justify-between">
                  <span className="grid size-13 place-items-center rounded-full bg-cyan-100 text-cyan-700 transition-colors duration-500 group-hover:bg-cyan-700 group-hover:text-white group-focus-visible:bg-cyan-700 group-focus-visible:text-white">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 text-steel-400 transition-colors duration-500 group-hover:text-cyan-700 group-focus-visible:text-cyan-700"
                  />
                </span>
                <span className="font-display text-xl font-bold text-indigo-900 transition-colors duration-500 group-hover:text-cyan-700 group-focus-visible:text-cyan-700">
                  {label}
                </span>
              </Link>
            </li>
          ))}
        </Reveal>
        <p className="mt-12 text-center text-sm text-steel-600">
          {company.name} · {company.address.lines.join(" ")} {company.address.region}
        </p>
      </div>
    </section>
  );
}
