import type { Metadata } from "next";
import { AppLink as Link } from "@/components/common/AppLink";
import { Button } from "@/components/common/Button";
import { ProductCard } from "@/components/common/ProductCard";
import { products } from "@/data/products";
import { company } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist or has moved.",
};

// Steam sterilizers that have real photographs, so a dead link still lands on the core product range.
const featured = ["semi-continues-steam-sterllizer", "batch-steam-sterilizer-2", "eto-sterilizer"];
const featuredProducts = products.filter((p) => featured.includes(p.slug));

const companyLinks = [
  { label: "About Us", href: "/about-us/" },
  { label: "Infrastructure", href: "/infrastructure/" },
  { label: "Quality", href: "/quality/" },
  { label: "Export", href: "/export/" },
  { label: "Our Clients", href: "/our-clients/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact Us", href: "/contact/" },
];

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export default function NotFound() {
  const call = company.mobiles[0];
  return (
    <>
      <section className="relative isolate overflow-hidden bg-indigo-950 pt-36 pb-16 text-white lg:pt-40 lg:pb-24">
        <div aria-hidden="true" className="bg-blueprint absolute inset-0 -z-10 opacity-60" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,rgb(0_154_211/0.3),transparent_58%)]"
        />
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <p className="hero-anim-up eyebrow text-cyan-300" style={delay(0.1)}>
              Error 404
            </p>
            <p
              aria-hidden="true"
              className="hero-anim-pop mt-3 select-none bg-linear-to-b from-white to-white/15 bg-clip-text font-display text-[clamp(6rem,17vw,12rem)] font-bold leading-[0.9] text-transparent"
              style={delay(0.2)}
            >
              404
            </p>
            <h1
              className="hero-anim-up mt-4 font-display text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-tight"
              style={delay(0.45)}
            >
              <span className="sr-only">Error 404: </span>Page not found
            </h1>
            <p
              className="hero-anim-up mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75"
              style={delay(0.6)}
            >
              The link may be old or the address mistyped. See our machinery below, or call us and we will point you to
              the right one.
            </p>
            <div className="hero-anim-up mt-9 flex flex-wrap justify-center gap-4" style={delay(0.75)}>
              <Button href="/">Back to Home</Button>
              <Button href="/products/" variant="outline-light">
                View Products
              </Button>
            </div>
            <p className="hero-anim-up mt-7 text-sm text-white/65" style={delay(0.9)}>
              Need a hand?{" "}
              <a href={call.href} className="font-bold text-white hover:text-cyan-300">
                <span className="link-grow">Call {call.display}</span>
              </a>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="nf-products" className="py-20 lg:py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-cyan-700">Our machinery</p>
              <h2 id="nf-products" className="mt-4 font-display text-[clamp(1.6rem,3vw,2.5rem)] font-bold text-indigo-900">
                Looking for a machine?
              </h2>
            </div>
            <Button href="/products/" variant="outline">
              View all products
            </Button>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="nf-company" className="bg-cyan-100 py-14">
        <div className="container-x text-center">
          <h2 id="nf-company" className="font-display text-xl font-bold text-indigo-900">
            Or explore JB Brothers
          </h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {companyLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center rounded-full border border-cyan-500/25 bg-white px-5 font-display text-sm font-bold text-indigo-900 transition-colors duration-500 hover:border-cyan-700 hover:bg-cyan-700 hover:text-white focus-visible:bg-cyan-700 focus-visible:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
