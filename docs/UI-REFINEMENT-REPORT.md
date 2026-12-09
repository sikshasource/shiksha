# Shiksha Source UI refinement

## Audit and design reference

The [baseline audit](UI-UX-AUDIT.md) covers the React and Vite architecture, public and protected route inventory, component duplication, baseline checks, and existing route and accessibility defects.

I inspected the live [Scaler homepage](https://www.scaler.com/) in Chrome at 1440 and 390 px on November 27, 2026. The desktop header is 65 px high and the mobile header is 57 px high. The first section-heading container measured 1,160 px on desktop and 350 px on mobile. The navigation puts program and resource disclosures beside a primary action on desktop and uses a compact trigger on mobile. A sequence of feature cards, program categories and detail panels, learner stories, and a grouped footer makes a long page easier to navigate. The homepage combines navy display text on a light hero with dark and light sections for different content. The inspected footer uses `#FAFAFA`. The desktop navigation controls measured 14 px at weight 500, with 8 × 16 px padding and a 150 ms transition. The program tabs use visible selected states and thin borders.

The sampled Scaler feature card was 280 × 322 px on desktop and 220 × 375 px in the mobile rail. It used 20 px padding, a 1 px blue border and square corners. The selected program panel was 893 px wide with 32 px padding on desktop and 358 px wide with 24 px padding on mobile. It used a `#011A53` surface. The desktop primary navigation action was 252 × 40 px with square corners, a `#004CE5` background and a 150 ms transition. The program and stories sections had 64 px vertical and 32 px inline padding on desktop, and 48 px vertical and 16 px inline padding on mobile. Scaler pairs icons with compact controls and illustrates learner stories with cards and video. Shiksha Source uses outline Lucide icons, small-radius controls and a quote-led stories section.

| Computed type | Scaler desktop | Scaler mobile | Shiksha Source |
| --- | --- | --- | --- |
| Hero | Clash Grotesk, 74 px / 77.7 px, 500, −2.22 px tracking | 41.5 px / 43.6 px, 500, −1.25 px tracking | Plus Jakarta Sans, 32–64 px, 800, 1.1 line height |
| Section heading | Clash Grotesk, 40 px / 48 px, 500 | 30.5 px / 36.5 px, 500 | 28–42 px, 800, 1.1 line height |
| Card heading | Plus Jakarta Sans, 24 px / 31.2 px, 600 | 20.2 px / 26.2 px, 600 | 20–24 px, 750, 1.25–1.3 line height |
| Lead text | Plus Jakarta Sans, 18 px / 28.8 px, 400 | 16.1 px / 25.7 px, 400 | 16–18 px, 400, 1.65 line height |

## Design and component architecture

The landing page uses Shiksha Source’s own academic deliverables as its visual reference. A tabbed project folder frames the existing mock interview interface. The subsequent sections explain deliverables, offer three routes into the real catalog, show project examples, and describe the process from discovery through final viva. The stylesheet keeps the blue wordmark and uses solid navy and pale blue fields. Existing student and mentor quotes and college names remain. The original generic portraits and rating icons were removed because the repository did not establish the attribution. The two homepage links that previously fell through the router now lead to the existing WhatsApp contact and the existing project examples on the homepage. The existing legal URLs are still in the footer.

`design-system.css` defines the type scale, whitespace, 14 px surface radii, 8 px control radii, restrained shadows, 170 ms transitions, responsive breakpoints, 16 px editable text, and visible focus outlines. Tailwind utilities consume shared tokens so inherited surfaces and existing components use the same palette.

| Role | Value |
| --- | --- |
| Brand and hover | `#1646D8`, `#1038B4` |
| Navy and accent | `#101B35`, `#DFE8FF` |
| Surface and alternate background | `#FFFFFF`, `#F5F7FC` |
| Text, secondary text, muted text | `#101828`, `#475467`, `#5D687A` |
| Border and focus | `#DCE3EF`, `#2557E5` |
| Success, warning, error | `#15803D`, `#925700`, `#B91C1C` |

- `Surface` provides the card border, radius and padding. It supports feature, selection, project, testimonial, form, empty and metric surfaces through the semantic element and composition chosen at each call site.
- `ProjectCatalog` renders the three existing catalog routes using a shared filters bar, result count, equal-height project cards, an image fallback, a filter reset, and the current purchase handler from each route.
- `Dialog` centralizes native focus containment, keyboard dismissal and trigger-focus restoration. It backs the public drawer, chat, profile edit and avatar panels, and admin search, form and confirmation panels.
- Shared navigation, footer, auth cards, and resource page headings use the same typography, spacing and focus rules. Admin views use denser surfaces, horizontally scrollable tables, stacked mobile modal fields, and labeled controls. Analytics and dashboard charts render factual empty states when there are no records.
- The variable Plus Jakarta Sans Latin subset is self-hosted as WOFF2 under its SIL Open Font License. Existing project screenshots were converted to WebP, the hero uses 560 and 1000 px sources, and below-the-fold project cards use lazy loading. Public and admin route modules load on demand. The chart library is deferred to the chart routes.
- Existing routes, validation rules, form request fields, API calls, auth providers, roles, guards, and the title and description metadata were kept. The new `robots.txt` corrects the preview server’s prior HTML fallback for that URL and retains default crawl access.

## Changed files

Paths below are relative to `frontend/`. Changes were compared to the starting working tree.

| Area | Files |
| --- | --- |
| Entry and styles | `index.html`, `src/App.jsx`, `src/index.css`, `src/design-system.css`, `public/robots.txt` |
| Public shell | `src/components/NavBar.jsx`, `Footer.jsx`, `ChatWidget.jsx`, `navigation.css` |
| Shared UI | `src/components/ui/Dialog.jsx`, `Surface.jsx`, `src/components/ProjectCatalog.jsx`, `project-catalog.css` |
| Public and student pages | `src/pages/Homepage.jsx`, `homepage.css`, `AboutUs.jsx`, `ByDomain.jsx`, `ByDegree.jsx`, `ByTechnology.jsx`, `CheatSheet.jsx`, `AtsResume.jsx`, `LogIn.jsx`, `SignUp.jsx`, `Profile.jsx` |
| Admin shell and shared UI | `src/admin/components/AdminHeader.jsx`, `AdminLayout.jsx`, `AdminSidebar.jsx`, `GlobalSearchModal.jsx`, `common/ConfirmDialog.jsx`, `common/DataTable.jsx`, `common/FormModal.jsx`, `common/MetricCard.jsx` |
| Admin pages | `src/admin/pages/AdminLogin.jsx`, `AnalyticsDashboard.jsx`, `DashboardOverview.jsx`, `ActivityLogsView.jsx`, `ModerationReports.jsx`, `CategoriesManagement.jsx`, `NotificationsManagement.jsx`, `ProjectsManagement.jsx`, `ResourcesManagement.jsx`, `SystemSettings.jsx`, `UsersManagement.jsx` |
| Assets | `public/fonts/plus-jakarta-sans-latin.woff2`, `public/fonts/OFL-Plus-Jakarta-Sans.txt`, and `public/Images/previews/{ad-analytics,disease-prediction,mock-interview,mock-interview-small}.webp` |

## Before and after

Chrome captures used the starting working tree and the revised production build, with 1440 × 960 desktop and 390 × 844 mobile viewports. The desktop homepage captures include the full page.

| View | Before desktop | After desktop | Before mobile | After mobile |
| --- | --- | --- | --- | --- |
| Homepage | [Before](ui-preview/home-before-desktop.jpg) | [After](ui-preview/home-after-desktop.jpg) | [Before](ui-preview/home-before-mobile.jpg) | [After](ui-preview/home-after-mobile.jpg) |
| Project catalog | [Before](ui-preview/catalog-before-desktop.jpg) | [After](ui-preview/catalog-after-desktop.jpg) | [Before](ui-preview/catalog-before-mobile.jpg) | [After](ui-preview/catalog-after-mobile.jpg) |
| Sign in | [Before](ui-preview/login-before-desktop.jpg) | [After](ui-preview/login-after-desktop.jpg) | [Before](ui-preview/login-before-mobile.jpg) | [After](ui-preview/login-after-mobile.jpg) |
| Registration | [Before](ui-preview/signup-before-desktop.jpg) | [After](ui-preview/signup-after-desktop.jpg) | [Before](ui-preview/signup-before-mobile.jpg) | [After](ui-preview/signup-after-mobile.jpg) |
| Cheat sheet | [Before](ui-preview/resources-before-desktop.jpg) | [After](ui-preview/resources-after-desktop.jpg) | [Before](ui-preview/resources-before-mobile.jpg) | [After](ui-preview/resources-after-mobile.jpg) |
| About | [Before](ui-preview/about-before-desktop.jpg) | [After](ui-preview/about-after-desktop.jpg) | [Before](ui-preview/about-before-mobile.jpg) | [After](ui-preview/about-after-mobile.jpg) |
| Resume | [Before](ui-preview/resume-before-desktop.jpg) | [After](ui-preview/resume-after-desktop.jpg) | [Before](ui-preview/resume-before-mobile.jpg) | [After](ui-preview/resume-after-mobile.jpg) |
| Admin sign in | [Before](ui-preview/admin-login-before-desktop.jpg) | [After](ui-preview/admin-login-after-desktop.jpg) | [Before](ui-preview/admin-login-before-mobile.jpg) | [After](ui-preview/admin-login-after-mobile.jpg) |
| Student profile | [Before](ui-preview/profile-before-desktop.jpg) | [After](ui-preview/profile-after-desktop.jpg) | [Before](ui-preview/profile-before-mobile.jpg) | [After](ui-preview/profile-after-mobile.jpg) |
| Admin dashboard | [Before](ui-preview/dashboard-before-desktop.jpg) | [After](ui-preview/dashboard-after-desktop.jpg) | [Before](ui-preview/dashboard-before-mobile.jpg) | [After](ui-preview/dashboard-after-mobile.jpg) |

Profile and dashboard images use the same isolated test sessions and empty admin API response on both builds. Their contents illustrate the interface.

## Performance and build

Lighthouse 13.6.0 ran with mobile simulation against both local production builds. The table pairs the sequential baseline with the recheck of the final production build. An earlier pass under concurrent browser load had more variable timing, including performance scores of 57 for the baseline and 71 for the redesign.

| Measurement | Baseline | Redesign |
| --- | ---: | ---: |
| Lighthouse performance | 69 | 98 |
| Accessibility | 75 | 100 |
| Best practices | 100 | 100 |
| SEO | 92 | 100 |
| Largest Contentful Paint | 5.05 s | 2.33 s |
| Cumulative Layout Shift | 0 | 0 |
| Total Blocking Time | 0.5 ms | 27 ms |
| Field INP | Unavailable | Unavailable |
| Initial JavaScript | 1,049.00 kB, 294.94 kB gzip | 317.16 kB, 105.52 kB gzip |
| Initial CSS | 100.39 kB, 15.86 kB gzip | 95.12 kB, 17.48 kB gzip |

- The pinned production build passed in a temporary copy. Vite reported no chunk above its 500 kB warning threshold after the redesign.
- Full ESLint execution still reports 40 errors and 12 warnings. The baseline had 46 errors and 12 warnings. The remaining lint issues are inherited unused variables, React hook rules, and fast-refresh export warnings.
- Dependency manifests and lockfiles matched the baseline, and the build used the existing pinned dependencies. Browser verification tools were installed outside the repository.

## Regression verification

- Browser widths were 320, 375, 390, 480, 768, 1024, 1280, 1440, and 1920 px. Ten public entry points, the signed-in profile, and all twelve authenticated admin child routes fit these widths without horizontal page overflow. Admin data tables retain horizontal scrolling within their own containers.
- Chrome exercised keyboard disclosure navigation, mobile drawer focus and Escape, skip navigation, FAQ toggling, filtering and resetting the catalog, the signed-out purchase handoff, cheat sheet search and copy, chat error handling, and signed-out protection on every protected admin URL and profile.
- Playwright used isolated HTTP responses for login, registration error feedback, chat server failure, and the authenticated admin route sweep. The tests checked the login and signup request fields and exercised profile editing controls, shared admin form dialogs, and admin search. These responses lived in the QA browser only.
- Axe reported zero violations across 20 public route and viewport combinations at 390 and 1440 px using the available WCAG 2.0, 2.1 and 2.2 A/AA rules. Keyboard checks covered the specific workflows listed above. This scope excludes a complete assistive technology and device conformance audit.

## Open items

- Valid live student and admin test accounts were unavailable. Live sign-in, Google OAuth, a successful production registration, database writes, analytics values, and the production chat service were outside the isolated verification. The existing dark-theme preference was outside the visual regression capture.
- The existing footer privacy and terms destinations still need pages. They currently resolve through the SPA fallback.
- Physical iOS and Android hardware and representative field INP were unavailable. Desktop Chrome’s mobile viewports and Lighthouse lab metrics were used for this report.
- The current frontend manifest has no unit, integration, E2E, or type-check scripts. Browser QA was executed directly against the local production build.
