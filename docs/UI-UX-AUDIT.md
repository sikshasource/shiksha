# Shiksha Source UI and UX audit

## Repository and baseline

The source is a React 19 SPA using Vite 7, React Router 7, Tailwind CSS 4, Lucide, Firebase authentication, and Recharts for admin analytics. A separate Express/Mongoose API and Python chat service supply the existing application integrations. The audit and baseline build used a temporary copy of the working tree with pinned dependencies. The working tree already contained extensive edits and tracked dependency deletions.

| Check | Baseline |
| --- | --- |
| Frontend production build | Passed with Vite 7.3.1. Initial bundle 1,049.00 kB JS (294.94 kB gzip) and 100.39 kB CSS (15.86 kB gzip). Vite flagged the JS chunk above 500 kB. |
| Frontend lint | Failed with 46 errors and 12 warnings. Rules include unused variables, hooks, and fast refresh exports. |
| Type check, unit, integration, E2E | No scripts, configuration, or runnable project suites found. Root `testing.py` is a standalone LinkedIn/Ollama example. |

## Route and component inventory

- Public shell and content serve `/`, `/aboutus`, `/by-domain`, `/by-degree`, `/by-technology`, `/cheatsheet`, and `/ats-resume`. The catalog pages use their existing local project data, filters, auth check, and WhatsApp purchase handoff.
- Account pages serve `/LogIn`, `/signup`, and `/profile`. Profile contains account details, projects, preferences, password settings, and editing dialogs.
- Admin serves `/admin/login` and protected `/admin` with dashboard, users, projects, categories, resources, posts, reports, notifications, analytics, activity-logs, settings, and roles child routes. Common components include a table, metric cards, confirmation and form modals, status badges, permission guards, and toasts.
- The mounted app uses `src/admin` for the active admin shell. A second admin shell and standalone custom-project and gallery components exist outside the reachable route table. `/custom-project`, `/project-gallery`, `/privacy`, and `/terms` fall through to the home redirect. Footer legal URLs are existing references and were retained.
- Global chat is mounted from `App.jsx`. Client UI has shared navigation and footer, while project grids, filter chrome, and forms repeat between routes.

## UI findings

- The homepage uses a simulated IDE, stock imagery presented alongside testimonial names, an illustrated example catalog, and background treatments that compete with the project messaging. Real project screenshots already exist in the repository.
- Global CSS loads five external font families and defines multiple glow, gradient, and entrance effects. Card treatments and spacing vary across the landing page, project filters, student tools, account and admin screens.
- Public navigation uses a clickable logo container and keeps its closed mobile menu in the tab order. Dropdown controls need state announcements and Escape handling. The homepage process duplicates layout for mobile and desktop and uses hover for its desktop progression. FAQ answers can clip because of a fixed maximum height.
- Several auth labels lack programmatic associations. Some mobile fields are smaller than 16 px. Icon-only links and some dialog close controls lack names. Shared tables need confined horizontal scrolling. Dark admin and live account views need separate validation with authenticated data.
- All routes, including admin charting, begin in one JavaScript bundle. Catalog and gallery media reserve aspect ratios but several images are eager or rely on remote hosts. Some local screenshots are over 1 MB each.
