import { externalCourses, hub, labs, sections, sources, types } from "./catalog.js";
import { areas, areaById, roadmaps } from "./paths.js";
import { sheets } from "./sheets.js";

const docAreas = {
  python: "full-stack", js: "full-stack", ts: "full-stack", c: "iot", sql: "full-stack",
  index: "system-design", git: "full-stack", github: "full-stack", linux: "full-stack",
  http: "networking", dns: "networking", cache: "system-design", docker: "full-stack",
  numpy: "ai-ml", pandas: "ai-ml", sklearn: "ai-ml", torch: "ai-ml", vision: "ai-ml",
  llm: "llm", vectors: "rag", langchain: "langchain", langgraph: "ai-agents",
  arduino: "iot", uno: "iot", esp32: "iot", mqtt: "iot", i2c: "iot", logic: "electronics",
};

export const docs = Object.entries(sources).map(([id, [title, url]]) => ({
  id: `docs-${id}`, title, url, area: docAreas[id], description: `Official reference for ${title.replace(/ (tutorials?|guide|reference|overview|documentation|specification|docs|concepts|fundamentals|manual|basics|course)$/i, "")}.`,
  type: "docs", tags: [id, "official reference"], art: "code",
}));

export const resources = [...externalCourses.filter(({ published }) => published), ...sheets, ...labs, ...roadmaps, ...docs];
export const resourceById = Object.fromEntries(resources.map((resource) => [resource.id, resource]));
export const resourceByPath = Object.fromEntries(resources.filter(({ path }) => path).map((resource) => [resource.path, resource]));
export const areaByPath = Object.fromEntries(areas.map((area) => [area.path, area]));
export const sectionByPath = Object.fromEntries(sections.map((section) => [`${hub}/${section[0]}`, section]));
export const groups = { interactive: sections[0], sheet: sections[1], lab: sections[2], roadmap: sections[3] };

const parent = ["Learning Hub", hub];
const rootTitle = "Student Learning Hub | Cheat Sheets & Interactive Labs | Shiksha Source";
export const hubPages = [
  {
    path: hub, title: rootTitle, description: "Explore technical cheat sheets, interactive learning resources, virtual labs and technology roadmaps covering AI, ML, LLMs, RAG, Arduino, IoT and software engineering.",
    image: "/Images/learning-hub/workbench.webp", index: true, crumbs: [parent],
  },
  ...sections.map(([slug, title, description]) => ({ path: `${hub}/${slug}`, title, description, index: true, crumbs: [parent, [title, `${hub}/${slug}`]] })),
  ...areas.map(({ title, path, description }) => ({ path, title: `${title} Learning Guide`, description, index: true, crumbs: [parent, [title, path]] })),
  ...resources.filter(({ path }) => path).map(({ title, path, description, type }) => ({
    path, title, description, index: true, crumbs: [parent, [groups[type][1], `${hub}/${groups[type][0]}`], [title, path]],
  })),
];

const approved = new Set([...externalCourses.map(({ url }) => url), ...docs.map(({ url }) => url), ...externalCourses.map(({ creatorUrl }) => creatorUrl)]);
export function externalUrl(url) {
  if (!approved.has(url)) throw new Error("Unregistered learning resource URL");
  const parsed = new URL(url);
  if (parsed.protocol !== "https:" || parsed.username || parsed.password || parsed.port) throw new Error("Unsafe learning resource URL");
  return url;
}

export function matchesResource(resource, query, filters) {
  const haystack = [resource.title, resource.description, areaById[resource.area]?.title, types[resource.type], ...resource.tags].join(" ").toLocaleLowerCase();
  return query.trim().toLocaleLowerCase().split(/\s+/).every((word) => haystack.includes(word))
    && (!filters.type || resource.type === filters.type)
    && (!filters.area || resource.area === filters.area)
    && (!filters.origin || (filters.origin === "external") === Boolean(resource.url))
    && (!filters.difficulty || filters.difficulty === resource.difficulty);
}
