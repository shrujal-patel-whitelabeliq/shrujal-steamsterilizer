/**
 * Navigation mirrors the live site's header and footer menus, except Management and
 * Mission: combined into one "Our Approach" page/link (both live URLs redirect there —
 * see next.config.ts).
 */

export interface NavItem {
  label: string;
  href: string;
  /** Renders the product mega-dropdown */
  hasProductMenu?: boolean;
}

export const headerNav: NavItem[] = [
  { label: "Products", href: "/#products", hasProductMenu: true },
  { label: "Our Approach", href: "/our-approach/" },
  { label: "Quality", href: "/quality/" },
  { label: "Export", href: "/export/" },
];

export const footerNavPart1: NavItem[] = [
  { label: "About Us", href: "/about-us/" },
  { label: "R & D", href: "/r-d/" },
  { label: "Vision", href: "/vision/" },
  { label: "Our Clients", href: "/our-clients/" },
  { label: "Export", href: "/export/" },
];

export const footerNavPart2: NavItem[] = [
  // Same order as the header menu first, then the remaining pages
  { label: "Our Approach", href: "/our-approach/" },
  { label: "Quality", href: "/quality/" },
  { label: "Feedback", href: "/feedback/" },
  { label: "Contact Us", href: "/contact/" },
  // Not in the live footer — added so these live pages are linked from somewhere:
  { label: "MD's Desk", href: "/mds-desk/" },
  { label: "Gallery", href: "/gallery/" },
];
