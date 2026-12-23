import { ChevronRight } from "lucide-react";
import { AppLink as Link } from "@/components/common/AppLink";
import { JsonLd } from "@/components/common/JsonLd";
import { company } from "@/data/site-content";
import { cn } from "@/lib/cn";

export interface Crumb {
  label: string;
  href: string;
}

/** Visible breadcrumb trail + matching BreadcrumbList structured data. Last crumb is the current page. */
export function Breadcrumbs({
  items,
  className,
  variant = "dark",
}: {
  items: Crumb[];
  className?: string;
  /** "dark" (default) for a dark/photo hero; "light" for a white hero background. */
  variant?: "dark" | "light";
}) {
  const trail = [{ label: "Home", href: "/" }, ...items];
  const light = variant === "light";
  return (
    <>
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          {trail.map((c, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className={cn("font-bold", light ? "text-cyan-700" : "text-cyan-300")}>
                    {c.label}
                  </span>
                ) : (
                  <>
                    <Link
                      href={c.href}
                      className={cn(
                        "transition-colors",
                        light ? "text-steel-600 hover:text-indigo-900" : "text-white/70 hover:text-white",
                      )}
                    >
                      {c.label}
                    </Link>
                    <ChevronRight
                      aria-hidden="true"
                      className={cn("size-3.5", light ? "text-steel-400" : "text-white/40")}
                    />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: `${company.url}${c.href}`,
          })),
        }}
      />
    </>
  );
}
