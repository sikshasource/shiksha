# Learning Hub verification

Checked on 27 November 2026 against a local production build.

## Build and content

- The frontend build passed and prerendered 96 public pages, including 53 Learning Hub routes. The route registry has unique resource IDs, paths, titles and descriptions.
- The 53 hub responses returned HTTP 200 with one H1, canonical URL, Open Graph title, breadcrumb structured data and a sitemap entry. An unknown hub path returned HTTP 404 with noindex.
- Fifteen Python examples and the C examples passed syntax checks. Representative version-sensitive library calls were checked against official references. The examples that require installed packages, databases, a broker or device hardware were reviewed as examples.
- Targeted ESLint passed for the Learning Hub feature and public integration files. The full frontend lint command reports the existing 38 errors and 12 warnings, including in admin code. The frontend package defines no type-check or test script.
- The four supplied course URLs returned 200 in Chrome and retained their exact fragments. Verification details and licensing findings are in [Third-party course attribution](THIRD-PARTY-ATTRIBUTION.md).

## Browser and simulation checks

- Chromium exercised the desktop dropdown with Arrow Down and Escape, focus return and mobile drawer navigation through touch emulation.
- Search, technology group buttons, result pagination, all resource filter types, empty results, reset, external link attributes and bookmarks were checked. Opening the hub and browsing its resources caused no requests to the four external course hosts.
- Roadmap completion and lab state persisted after reload. The browser clipboard received the copied example. The print action invoked browser printing and Chrome generated an A4 PDF from the print layout.
- All seven labs were exercised through their controls. Separate math checks covered empty input, zero vectors, train versus held-out errors, confusion counts, forward pass output and queue behaviour.
- Automated WCAG 2.1 A/AA axe checks found zero violations in the main content of the hub overview, resource library, Python cheat sheet and machine learning lab at 375 CSS pixels. Overflow, visible hero breadcrumbs, reduced motion and desktop navigation width were checked. No physical handset or screen reader was used.
- Existing project search and catalogue-to-detail navigation worked in Chromium. The existing homepage, project catalogue, RAG project category and original developer cheat sheets also served prerendered content.

## Admin and publication

Chrome verified draft creation, publication and category changes against a stubbed API. It also verified that the public library resolves registered destinations and rejects unknown keys. The public endpoint was checked with mocked data for its published-only query, field projection, entry limit and database failure handling. The built-in library has no database dependency. Live database publishing and production deployment were outside the local verification.


## Performance

Mobile Lighthouse on the local production preview measured 91 performance for the hub and 95 for the existing homepage. Both scored 100 for accessibility, best practices and SEO and had zero cumulative layout shift. Hub LCP was 3.4 seconds under simulated throttling and homepage LCP was 2.8 seconds. The header uses a 5.4 KB WebP copy of the existing artwork, and the mobile hero uses a 42 KB source. These are local measurements.
