import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import openDialogFrom from "../motion/openDialogFrom";
import Dialog from "../components/ui/Dialog";
import { DetailNavigation, ProjectGallery, ProjectWorkflow } from "../components/marketing/ProjectInteractions";
import CustomProject from "../components/CustomProject";
import {
  Closing, EnquiryLink, Faq, GuideLinks, MarketingHeader, MarketingPage, ProcessSteps, ProjectTile, SectionHeading, TopicLinks,
} from "../components/marketing/Marketing";
import { guideBySlug, guideDate, guidePath, guides } from "../content/guides";
import { detailBySlug, detailedProjects, featuredProjects, projectCatalogue, projectPath } from "../content/projects";
import { homeFaq, learningServices, whatsappUrl } from "../content/services";
import { topicById, topicPath, topics } from "../content/topics";

const unique = (values) => [...new Set(values.filter(Boolean))].sort();
const filterDefinitions = [
  ["topic", "Technology", topics.slice(0, 7).map(({ id, short }) => [id, short])],
  ["degree", "Academic level", unique(projectCatalogue.flatMap((project) => project.degrees)).map((value) => [value, value])],
  ["difficulty", "Difficulty", unique(projectCatalogue.map((project) => project.difficulty)).map((value) => [value, value])],
  ["material", "Hardware or software", [["Hardware", "Hardware"], ["Software", "Software"]]],
  ["stack", "Technology stack", unique(projectCatalogue.flatMap((project) => project.stack)).map((value) => [value, value])],
  ["type", "Project type", unique(projectCatalogue.map((project) => project.type)).map((value) => [value, value])],
];

const featuredSlugs = new Set(featuredProjects.map(({ slug }) => slug));
const orderedCatalogue = [...featuredProjects.map(({ slug }) => projectCatalogue.find((project) => project.slug === slug)), ...projectCatalogue.filter(({ slug }) => !featuredSlugs.has(slug))];

function CatalogueFilters({ filters, update }) {
  return <div className="marketing-filter-grid">
    {filterDefinitions.map(([name, label, choices]) => <label key={name}>{label}<select value={filters[name] ?? ""} onChange={(event) => update(name, event.target.value)}><option value="">All</option>{choices.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>)}
  </div>;
}

function Catalogue() {
  const [filters, setFilters] = useState({});
  const [limit, setLimit] = useState(12);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const query = (filters.query ?? "").trim().toLowerCase();
  const results = orderedCatalogue.filter((project) => {
    const searchable = [project.title, project.description, topicById[project.topic]?.short, ...(project.stack ?? [])].join(" ").toLowerCase();
    return (!query || searchable.includes(query))
      && (!filters.topic || project.topic === filters.topic)
      && (!filters.degree || project.degrees.includes(filters.degree))
      && (!filters.difficulty || project.difficulty === filters.difficulty)
      && (!filters.material || (project.topic === "iot" ? "Hardware" : "Software") === filters.material)
      && (!filters.stack || project.stack.includes(filters.stack))
      && (!filters.type || project.type === filters.type);
  });
  function update(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
    setLimit(12);
  }
  function reset() { setFilters({}); setLimit(12); }
  return (
    <MarketingPage>
      <MarketingHeader title="Explore technology projects" description="Search the existing catalogue, inspect repository examples and compare proposed ideas for your next prototype." />
      <section className="ui-section">
        <div className="ui-container">
          <div className="ui-card marketing-form" role="search" aria-label="Filter project catalogue">
            <label>Search projects<input type="search" placeholder="Try ESP32, RAG or web development" value={filters.query ?? ""} onChange={(event) => update("query", event.target.value)} /></label>
            <div className="catalogue-filters-desktop"><CatalogueFilters filters={filters} update={update} /></div>
            <div className="catalogue-filter-actions">
              <button type="button" className="ui-button ui-button--outline catalogue-filter-trigger" aria-haspopup="dialog" onClick={(event) => openDialogFrom(event, () => setFiltersOpen(true))}>More filters</button>
              <button type="button" className="ui-button ui-button--outline" onClick={reset}>Reset filters</button>
            </div>
          </div>
          <div className="catalogue-category-tabs" role="group" aria-label="Project categories">
            {[["", "All projects"], ...topics.slice(0,7).map(({id, short}) => [id, short])].map(([id, label]) => <button type="button" key={id} aria-pressed={(filters.topic ?? "") === id} onClick={() => update("topic", id)}>{label}</button>)}
          </div>
          <Dialog open={filtersOpen} onClose={() => setFiltersOpen(false)} dismissOnBackdrop className="catalogue-filters-dialog" aria-labelledby="filter-dialog-title">
            <div className="marketing-form">
              <h2 id="filter-dialog-title">Project filters</h2>
              <CatalogueFilters filters={filters} update={update} />
              <div className="catalogue-filter-actions"><button type="button" className="ui-button" onClick={() => setFiltersOpen(false)}>Show {results.length} results</button><button type="button" className="ui-button ui-button--outline" onClick={reset}>Clear selections</button></div>
            </div>
          </Dialog>
          <div className="marketing-catalogue-status"><h2>Project catalogue</h2><p role="status">Showing {Math.min(limit, results.length)} of {results.length} projects</p></div>
          {results.length ? <div key={filters.topic ?? ""} className="marketing-grid marketing-result-update">{results.slice(0, limit).map((project, index) => <ProjectTile key={project.slug} project={project} reveal={index % 3} />)}</div> : <div className="ui-card marketing-result-update"><h3>No matching projects</h3><p>Try a shorter search or reset the filters.</p></div>}
          {limit < results.length && <button type="button" className="ui-button ui-button--outline marketing-more" onClick={() => setLimit(limit + 12)}>Show more projects</button>}
        </div>
      </section>
      <section className="ui-section marketing-tinted"><div className="ui-container"><SectionHeading title="Compare technology domains" /><TopicLinks ids={topics.map(({ id }) => id)} /></div></section>
      <Closing />
    </MarketingPage>
  );
}

const academicExamples = {
  "final-year": ["rag-based-document-question-answering", "machine-learning-fraud-detection", "smart-agriculture-monitoring"],
  mini: ["ai-resume-and-job-description-analyzer", "intelligent-energy-monitoring", "ai-object-detection"],
};

function TopicPage({ topic }) {
  const projects = academicExamples[topic.id]?.map((slug) => detailBySlug[slug]) ?? projectCatalogue.filter((project) => project.topic === topic.id);
  const guide = guideBySlug[topic.guide];
  return (
    <MarketingPage>
      <MarketingHeader title={topic.title} description={topic.description} crumbs={[["Projects", "/projects"], [topic.short]]}><div className="marketing-actions"><a href="#topic-projects" className="ui-button">Explore projects</a><EnquiryLink outline /></div></MarketingHeader>
      <div className="ui-section ui-container marketing-split marketing-split--detail">
        <section className="marketing-prose">
          <h2>What you can build</h2><p>{topic.intro}</p><p>{topic.uses}</p>
          <h2>How to develop and test it</h2><p>{topic.practice}</p>
          <h2>Common implementation challenges</h2><p>{topic.challenge}</p>
        </section>
        <aside className="ui-card marketing-aside">
          <h2>Tools and experience</h2>
          <p>{topic.level}</p>
          <ul className="marketing-chips mt-4" aria-label="Suggested tools">{topic.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
          <p><Link to={guidePath(guide.slug)} className="marketing-text-link">{guide.title}</Link></p>
        </aside>
      </div>
      <section className="ui-section marketing-tinted" id="topic-projects"><div className="ui-container"><SectionHeading title="Projects to explore" description="Repository examples, catalogue listings and proposed ideas are labelled on each card." />
        <div className="marketing-grid">{projects.map((project) => <ProjectTile key={project.slug} project={project} />)}</div>
      </div></section>
      <section className="ui-section ui-container"><SectionHeading title="A question students ask" /><Faq questions={[topic.faq]} /></section>
      <section className="ui-section marketing-tinted"><div className="ui-container"><SectionHeading title="Related technology domains" /><TopicLinks ids={topic.related} /></div></section>
      <Closing />
    </MarketingPage>
  );
}

const detailSections = [["project-problem", "Problem"], ["project-implementation", "Implementation"], ["project-workflow", "Workflow"], ["project-testing", "Testing"], ["project-requirements", "Requirements"]];
const projectImageSizes = { "mock-interview": [1000,553], "disease-prediction": [626,400], "ad-analytics": [800,469] };
const workflowNotes = {
  "rag-based-document-question-answering": [
    "Extract text alongside source titles and page IDs. Flag unreadable pages for review.",
    "Divide text at useful boundaries, then create an embedding for each passage.",
    "Index the passages and return a shortlist relevant to the question.",
    "When the shortlist is noisy, compare a reranker against your simple baseline.",
    "Provide selected passages to the model and require a source reference or an explicit no-answer response.",
    "Check retrieval hits, citation accuracy and behaviour on questions the collection cannot answer.",
  ],
  "smart-agriculture-monitoring": [
    "Calibrate the sensor with repeatable wet and dry soil samples.",
    "Use a rolling summary if individual readings are too noisy for your demonstration.",
    "Timestamp and queue readings on the ESP32 when Wi-Fi drops.",
    "Display trend lines and check whether missing or duplicate records are visible.",
  ],
};

function ProjectDetail({ project }) {
  const topic = topicById[project.topic];
  const gallery = project.image ? [{ src: `/Images/previews/${project.image}.webp`, alt: project.alt, width: projectImageSizes[project.image][0], height: projectImageSizes[project.image][1] }, ...(project.gallery ?? [])] : [];
  const related = detailedProjects.filter((candidate) => candidate.topic === project.topic && candidate.slug !== project.slug);
  return (
    <MarketingPage>
      <MarketingHeader title={project.title} description={project.description} crumbs={[["Projects", "/projects"], [topic.short, topicPath(topic.id)], [project.title]]}>
        <div className="marketing-actions"><EnquiryLink project={project.title}>Enquire about this project</EnquiryLink></div>
      </MarketingHeader>
      <DetailNavigation sections={detailSections} />
      <div className="ui-section ui-container marketing-split marketing-split--detail">
        <article className="marketing-prose">
          {gallery.length > 0 && <ProjectGallery key={project.slug} title={project.title} images={gallery} />}
          <h2 id="project-problem">Problem statement</h2><p>{project.problem}</p>
          <h2 id="project-implementation">{project.image ? "Interface and implementation guidance" : "Proposed implementation"}</h2><p>{project.approach}</p>
          <h2 id="project-workflow">System workflow</h2><ProjectWorkflow key={project.slug} steps={project.steps} notes={workflowNotes[project.slug]} />
          <h2 id="project-testing">Testing and expected outcomes</h2><p>{project.evaluation}</p>
          <h2>What you’ll learn</h2><p>{project.skills}</p>
          <h2>Known limitations</h2><p>{project.limits}</p>
        </article>
        <aside className="ui-card marketing-aside">
          <p className="marketing-status">{project.status}</p>
          <div className="marketing-faq mt-4" id="project-requirements"><details open><summary>Requirements</summary><p>{project.requirements}</p></details></div>
          {project.stack.length > 0 && <><h2 className="mt-4">Technology stack</h2><ul className="marketing-chips mt-3" aria-label="Technology stack">{project.stack.map((name) => <li key={name}>{name}</li>)}</ul></>}
          <Link className="marketing-text-link mt-3" to={guidePath(topic.guide)}>Read the related learning guide</Link>
        </aside>
      </div>
      <section className="ui-section marketing-tinted"><div className="ui-container"><SectionHeading title="Related projects" />
        {related.length ? <div className="marketing-grid">{related.slice(0, 3).map((candidate) => <ProjectTile key={candidate.slug} project={candidate} />)}</div> : <p><Link to={topicPath(topic.id)} className="marketing-text-link">Explore {topic.short.toLowerCase()}</Link></p>}
      </div></section>
      <Closing />
    </MarketingPage>
  );
}

function GuideDetail({ guide }) {
  return (
    <MarketingPage>
      <MarketingHeader title={guide.title} description={guide.description} crumbs={[["Learning guides", "/blog"], [guide.title]]}>
        <p className="mt-4 text-sm">Shiksha Source <span aria-hidden="true">·</span> <time dateTime={guideDate}>27 November 2026</time></p>
      </MarketingHeader>
      <div className="ui-section ui-container marketing-split marketing-split--detail">
        <article className="marketing-prose">
          {guide.sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
          <h2>References</h2><ul>{guide.sources.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </article>
        <aside className="ui-card marketing-aside"><h2>Try an example project</h2><Link to={projectPath(guide.project)} className="marketing-text-link">{detailBySlug[guide.project].title}</Link><p>Review the requirements, workflow and evaluation before deciding on a scope.</p></aside>
      </div>
      <section className="ui-section marketing-tinted"><div className="ui-container"><SectionHeading title="Explore related technology domains" /><TopicLinks ids={guide.related} /></div></section>
      <Closing />
    </MarketingPage>
  );
}

function Enquiry() {
  const { search } = useLocation();
  const project = new URLSearchParams(search).get("project")?.slice(0, 150) ?? "";
  return (
    <MarketingPage>
      <MarketingHeader title="Custom project development" description="Discuss your academic project, technical interests and expected demonstration. We’ll use those details to assess the scope and the type of guidance you need." />
      <section className="ui-section ui-container marketing-split">
        <div className="marketing-prose">
          <h2>What to share</h2><p>Bring your problem statement, course requirements, preferred tools and expected timeline. For hardware projects, include the equipment you already have. For AI projects, tell us what data you can use.</p>
          <h2>How scope and costs are agreed</h2><p>Discuss milestones, the work you’ll do, the support you need and any external costs for hardware, hosting or model APIs. Ask for a quote and clarify source-code access and reuse rights before starting.</p>
          <h2>Academic integrity</h2><p>Check your institution’s rules on outside support and disclosure. Participate in the work and represent your own contributions accurately.</p>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="ui-button ui-button--outline mt-4">Discuss on WhatsApp</a>
          <p className="mt-3 text-sm"><Link to="/privacy-policy">Read how enquiry details are handled</Link></p>
        </div>
        <div id="enquiry"><CustomProject key={project} project={project} /></div>
      </section>
    </MarketingPage>
  );
}

function InformationalPage({ path }) {
  const info = {
    "/how-it-works": ["How project development works", "From your first enquiry to a demonstration you can explain."],
    "/project-mentorship": ["Project mentorship for students", "Get guidance on concept selection, architecture, implementation, documentation and demonstration preparation."],
    "/contact": ["Contact Shiksha Source", "Discuss a project idea or ask what information to include in your requirements."],
    "/blog": ["Technology learning guides", "Practical guides to planning, implementing and evaluating a student technology project."],
    "/privacy-policy": ["Privacy information", "How the features on this website handle the information you provide."],
    "/terms-and-conditions": ["Project guidance and terms information", "Points to confirm before starting a project or sharing materials."],
  };
  const [title, description] = info[path];
  return (
    <MarketingPage>
      <MarketingHeader title={title} description={description} />
      <div className="ui-section ui-container">
        {path === "/blog" && <><SectionHeading title="Read the latest guides" /><GuideLinks guides={guides} /><div className="marketing-actions"><Link to="/cheatsheet" className="ui-button ui-button--outline">Developer cheat sheets</Link><Link to="/ats-resume" className="ui-button ui-button--outline">Résumé templates</Link></div></>}
        {path === "/how-it-works" && <div className="marketing-split"><div className="marketing-prose"><h2>Agree on the scope before building</h2><p>Start with one demonstration you can evaluate and explain. Confirm your role in development, the material you can share and the work your institution expects you to do yourself.</p><p>Bring a preferred stack or let the project requirements guide your choice. Check availability of datasets, devices and third-party services before relying on them.</p><Link to="/project-mentorship">Explore mentoring topics</Link></div><section><h2 className="mb-4">Your five project milestones</h2><ProcessSteps /></section></div>}
        {path === "/project-mentorship" && <><div className="marketing-grid">{learningServices.map(([label, text]) => <section className="ui-card marketing-topic" key={label}><h2 className="text-xl">{label}</h2><p>{text}</p></section>)}</div><div className="marketing-prose mt-6"><h2>Prepare for a mentoring discussion</h2><p>Bring your current code, notes or a diagram if you have one. Identify a specific blocker. For example, you might need to explain why test data leaked into training or how a sensor recovers from a network interruption.</p><p>Mentoring should help you make and explain your own decisions. Confirm any limits on outside help with your institution.</p><Link to="/how-it-works">See the development process</Link></div></>}
        {path === "/contact" && <div className="marketing-split"><section className="marketing-prose"><h2>Talk to the team</h2><p>Call <a href="tel:+919482384644">+91 94823 84644</a> or send a short message with your course, the problem you want to solve and when you need to demonstrate it.</p><div className="marketing-actions"><a href={whatsappUrl} className="ui-button" target="_blank" rel="noreferrer">Contact us on WhatsApp</a><EnquiryLink outline>Use the enquiry form</EnquiryLink></div></section><section className="ui-card marketing-aside"><h2>Before you contact us</h2><p>Check the frequently asked questions to learn what to prepare and how scope and costs are discussed.</p><Faq questions={[homeFaq[7], homeFaq[9]]} /></section></div>}
        {path === "/privacy-policy" && <article className="marketing-prose"><h2>Project enquiries</h2><p>The enquiry form sends your name, chosen topic, budget preference, requirements and any contact details you enter to the Shiksha Source enquiry service. Include only the information you want the team to use to respond.</p><h2>Accounts and messaging</h2><p>Google sign-in uses Firebase and Google. WhatsApp links open WhatsApp. The chat tool sends the text you submit to the site’s chat service. Each service may handle information according to its own terms.</p><h2>Questions about your information</h2><p>Contact the team if you have a question about what you submitted or want to request a correction. <Link to="/contact">Contact Shiksha Source</Link>.</p></article>}
        {path === "/terms-and-conditions" && <article className="marketing-prose"><h2>Project scope and ownership</h2><p>Before agreeing to work, confirm scope, expected deliverables, pricing, third-party costs, access to code and materials, and any rights to reuse or redistribute them.</p><h2>Academic use</h2><p>Follow your institution’s rules for collaboration, outside guidance and disclosure. Cite sources, identify your contribution and take responsibility for claims you make about the project.</p><h2>Demonstrations and limitations</h2><p>Project examples show learning approaches. Check hardware, hosting and software requirements before relying on a prototype. Ask the team about the scope of any example you are considering.</p><Link to="/contact">Discuss your questions with the team</Link></article>}
      </div>
      {["/how-it-works", "/project-mentorship", "/blog"].includes(path) && <Closing />}
    </MarketingPage>
  );
}

export function NotFound() {
  return <MarketingPage><MarketingHeader title="Page not found" description="This path does not point to a Shiksha Source page. Explore the catalogue or return home."><div className="marketing-actions"><Link className="ui-button" to="/projects">Explore projects</Link><Link className="ui-button ui-button--outline" to="/">Back to home</Link></div></MarketingHeader></MarketingPage>;
}

export default function PublicPage() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  if (path === "/projects") return <Catalogue />;
  if (path === "/custom-project-development") return <Enquiry />;
  if (path.startsWith("/projects/")) {
    const slug = path.slice(10);
    const project = Object.hasOwn(detailBySlug, slug) ? detailBySlug[slug] : null;
    return project ? <ProjectDetail key={project.slug} project={project} /> : <NotFound />;
  }
  if (path.startsWith("/blog/")) {
    const slug = path.slice(6);
    const guide = Object.hasOwn(guideBySlug, slug) ? guideBySlug[slug] : null;
    return guide ? <GuideDetail guide={guide} /> : <NotFound />;
  }
  const topic = topics.find(({ id }) => topicPath(id) === path);
  if (topic) return <TopicPage topic={topic} />;
  return <InformationalPage path={path} />;
}
