import { detailedProjects, projectPath } from "./projects.js";
import { guideDate, guidePath, guides } from "./guides.js";
import { topicById, topicPath, topics } from "./topics.js";

import { hubPages } from "../features/learning-hub/registry.js";

export const defaultSiteOrigin = "https://shiksha-source-co.netlify.app";
export const siteName = "Shiksha Source";
export const redirects = {
  "/about": "/aboutus",
  "/generative-ai-projects": "/llm-projects",
  "/langchain-projects": "/ai-agent-projects",
  "/engineering-projects": "/final-year-projects",
  "/custom-project": "/custom-project-development",
  "/project-gallery": "/projects",
  "/privacy": "/privacy-policy",
  "/terms": "/terms-and-conditions",
};

const legacyPublic = [
  ["/", "AI, ML, LLM & IoT Student Projects", "Explore AI, machine learning, LLM, RAG, LangChain and IoT projects for students. Get practical project development guidance from Shiksha Source."],
  ["/aboutus", "About Shiksha Source", "Learn how Shiksha Source helps students across India develop, test, document and explain technology projects."],
  ["/by-domain", "Browse Projects by Domain", "Filter the existing Shiksha Source catalogue by project domain and difficulty."],
  ["/by-degree", "Browse Projects by Degree and Semester", "Compare BTech, BCA and MCA project listings by degree and semester."],
  ["/by-technology", "Browse Projects by Technology", "Filter the existing student project catalogue by programming stack and project type."],
  ["/cheatsheet", "Developer Cheat Sheets", "Find quick references and copy examples for frontend, backend and database development."],
  ["/ats-resume", "ATS-Friendly Student Resume Template", "Compare Overleaf and Google Docs versions of a single-column résumé template for technology students."],
];

const marketingPublic = [
  ["/projects", "Explore Technology Projects", "Search existing student project listings, repository examples and proposed ideas by technology, academic level, stack and difficulty."],
  ["/custom-project-development", "Custom Student Project Development", "Discuss an academic project in AI, ML, LLM, RAG, IoT or software. Share your technical goals and enquiry details with Shiksha Source."],
  ["/project-mentorship", "Project Mentorship for Students", "Explore guidance for selecting, building, testing, documenting and demonstrating a student technology project."],
  ["/how-it-works", "How Student Project Development Works", "See the five project milestones, from sharing requirements through implementation, testing and demonstration."],
  ["/contact", "Contact Shiksha Source", "Discuss a student technology project by WhatsApp, phone or the Shiksha Source enquiry form."],
  ["/blog", "Technology Learning Guides for Students", "Read practical guides to RAG, LangChain, choosing an engineering project and selecting an IoT development board."],
  ["/privacy-policy", "Privacy Information", "Read how site features handle project enquiries, accounts and messages.", false],
  ["/terms-and-conditions", "Project Guidance and Terms Information", "Read what to confirm about project scope, costs, materials and academic integrity.", false],
];

const meta = (path, title, description, index = true) => ({ path, title, description, index, crumbs: [[title, path]] });
export const marketingPaths = [...marketingPublic.map(([path]) => path), ...topics.map(({ id }) => topicPath(id))];
export const publicPages = [
  ...hubPages,
  ...legacyPublic.map((entry) => ({ ...meta(...entry), crumbs: entry[0] === "/aboutus" ? [["About Shiksha Source", "/aboutus"]] : null })),
  ...marketingPublic.map((entry) => meta(...entry)),
  ...topics.map((topic) => ({ ...meta(topicPath(topic.id), topic.title, topic.description), crumbs: [["Projects", "/projects"], [topic.short, topicPath(topic.id)]] })),
  ...detailedProjects.map((project) => {
    const topic = topicById[project.topic];
    const path = projectPath(project.slug);
    return { ...meta(path, project.title, project.description), image: project.image ? `/Images/previews/${project.image}.webp` : null, crumbs: [["Projects", "/projects"], [topic.short, topicPath(topic.id)], [project.title, path]] };
  }),
  ...guides.map((guide) => {
    const path = guidePath(guide.slug);
    return { ...meta(path, guide.title, guide.description), article: { published: guideDate }, crumbs: [["Learning guides", "/blog"], [guide.title, path]] };
  }),
];
const index = new Map(publicPages.map((page) => [page.path, page]));
export const adminPaths = ["/admin", "/admin/login", ...["dashboard", "users", "projects", "categories", "resources", "posts", "reports", "notifications", "analytics", "activity-logs", "settings", "roles"].map((path) => `/admin/${path}`)];
export const nonIndexablePaths = ["/LogIn", "/signup", "/profile", ...adminPaths];
export const notFound = meta("/404", "Page Not Found", "The requested Shiksha Source page could not be found.", false);
export const privatePage = (path) => meta(path, path === "/LogIn" ? "Sign In" : path === "/signup" ? "Create an Account" : path === "/profile" ? "Student Profile" : "Admin Workspace", "Account and administrative workspace for Shiksha Source.", false);

export function normalisePath(pathname) {
  const lower = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  return lower === "/login" ? "/LogIn" : lower;
}

export function getPage(pathname) {
  const path = normalisePath(pathname);
  const canonical = Object.hasOwn(redirects, path) ? redirects[path] : path;
  return index.get(canonical) ?? (nonIndexablePaths.includes(path) ? privatePage(path) : notFound);
}

export function parseSiteOrigin(value) {
  const url = new URL(value || defaultSiteOrigin);
  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
    throw new Error("VITE_SITE_URL must be the public HTTPS origin with no path, query or credentials.");
  }
  return url.origin;
}

export function getHead(page, origin) {
  const url = origin + page.path;
  const title = page.title.endsWith(siteName) ? page.title : `${page.title} | ${siteName}`;
  const image = origin + (page.image ?? "/Images/previews/mock-interview.webp");
  const structured = [];
  if (page.index) {
    structured.push({
      "@type": "WebPage", "@id": `${url}#webpage`, url, name: page.title, description: page.description,
      isPartOf: { "@id": `${origin}/#website` }, inLanguage: "en-IN",
    });
    if (page.path === "/") {
      structured.push(
        { "@type": "Organization", "@id": `${origin}/#organization`, name: siteName, url: `${origin}/`, logo: `${origin}/Images/Header_Logo.png` },
        { "@type": "WebSite", "@id": `${origin}/#website`, name: siteName, url: `${origin}/`, inLanguage: "en-IN", publisher: { "@id": `${origin}/#organization` } },
      );
    } else if (page.crumbs) {
      structured.push({
        "@type": "BreadcrumbList",
        itemListElement: [["Home", "/"], ...page.crumbs].map(([name, href], index) => ({ "@type": "ListItem", position: index + 1, name, item: origin + href })),
      });
    }
    if (page.article) structured.push({
      "@type": "Article", headline: page.title, description: page.description, mainEntityOfPage: { "@id": `${url}#webpage` },
      datePublished: page.article.published, author: { "@type": "Organization", name: siteName, url: `${origin}/aboutus` },
    });
    if (page.path === "/custom-project-development" || page.path === "/project-mentorship") {
      structured.push({ "@type": "Service", name: page.title, description: page.description, url, provider: { "@type": "Organization", name: siteName, url: `${origin}/` } });
    }
  }
  return { title, description: page.description, index: page.index, canonical: page.path === "/404" || nonIndexablePaths.includes(page.path) ? null : url, image, type: page.article ? "article" : "website", structured };
}
