# Existing URLs & Redirect Map

`next.config.ts` sets `trailingSlash: true`, so every live WordPress URL keeps its exact path.

Checked against the live WordPress page sitemap (`/wp-sitemap-posts-page-1.xml`, 38 URLs): every page is built and returns 200.

| Live URL | New route | Status |
|---|---|---|
| `/` | `/` | ✅ Built |
| `/about-us/`, `/mds-desk/`, `/r-d/`, `/vision/`, `/mission/`, `/quality/`, `/management/`, `/export/`, `/our-clients/`, `/contact/`, `/feedback/`, `/infrastructure/`, `/network/`, `/gallery/`, `/products/` | same | ✅ Built |
| 21 product URLs (see `products-inventory.md`) | same (`src/app/[slug]/`) | ✅ Built |
| `/our-service/` | `/` (301) | Empty, unlinked WordPress page that is still in the live sitemap — redirected so the indexed URL doesn't 404. Drop the entry in `next.config.ts` if the client prefers a 404/410. |
| `/home-2/`, `/feed/`, `/comments/feed/` | `/` (301) | Old homepage slug and WordPress feeds |

## Not migrated (404 on the new site)

The live WordPress sitemaps also list 44 theme-demo URLs that return 200 on the old site but contain only Lorem Ipsum filler, not company content:
8 posts (`/here-are-some-pictures-of-our-jobs-electric-did-last-year*/`), 13 `/portfolios/*` entries, 6 `/category/*`, 11 `/tag/*`, 3 `/portfolios_category/*`, 1 `/portfolios_tag/*`, 2 `/type/*`.
They now hit the branded 404 page (`src/app/not-found.tsx`, status 404, `noindex`). WordPress system URLs (`/wp-json/…`, `/xmlrpc.php`, `/wp-admin/`) are also not migrated.

`sitemap.xml` lists the 37 built routes (`src/lib/routes.ts`). `tests/e2e/seo.spec.ts` asserts that all 37 live pages are in it and return 200.
