"use client";

import { usePathname } from "next/navigation";
import { AppLink as Link } from "@/components/common/AppLink";
import { isActivePath } from "@/lib/routes";
import { cn } from "@/lib/cn";

/** Footer link that highlights itself on the current page. */
export function FooterLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const active = isActivePath(usePathname(), href);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        className,
        // Links are full white (plain footer text is dimmer); the current page is also bold.
        "text-white",
        active && "font-bold",
      )}
    >
      <span className="link-grow">{children}</span>
    </Link>
  );
}
