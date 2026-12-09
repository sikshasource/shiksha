import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowRight, BookOpen, Clipboard, FlaskConical, Map, Printer } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Breadcrumbs, Faq, MarketingHeader, MarketingPage, SectionHeading } from "../components/marketing/Marketing";
import { topicPath } from "../content/topics";
import { externalCourses, hub, labs, sections, sources } from "../features/learning-hub/catalog";
import { areas, roadmaps } from "../features/learning-hub/paths";
import { areaByPath, groups, resourceById, resourceByPath, sectionByPath } from "../features/learning-hub/registry";
import { Library, RecentLearning, Shelf } from "../features/learning-hub/HubCollections";
import { BookmarkButton, Outlink, ResourceGrid } from "../features/learning-hub/ResourceCard";
import { recordVisit, setProgress, useHubProgress } from "../features/learning-hub/useHubProgress";
import { normalisePath } from "../content/siteRoutes";

const LabRunner = lazy(() => import("../features/learning-hub/LabRunner"));
const interview = [
  ["Show your project in five minutes", "Explain the user and goal in one sentence. Walk through one successful flow, point out a failure you handled and show a measurable result. Prepare a local recording if the live demo depends on a network.", "Can a reviewer repeat your result from the README?"],
  ["Defend a model choice", "Name your baseline, the label distribution and the held-out metric. Explain why changing the decision threshold helps one class of errors and hurts another.", "How would you know your train/test split leaked data?"],
  ["Explain a RAG result", "Trace the question to the retrieved text, point to the passage supporting the response and show what happens when none of the passages is relevant.", "What would you measure separately for retrieval and generation?"],
  ["Debug a sensor demo", "Show the sensor value before transmission, then inspect the server timestamp and dashboard display. Simulate a connection loss and explain how stale readings are identified.", "How do you detect a duplicate message after reconnecting?"],
  ["Estimate a system bottleneck", "Give request rate, peak demand, service capacity and units. Explain how cache hits change backend demand, then name the failure mode when the cache is empty.", "Which metric would show whether the change helped slow requests?"],
];
const technologyGroups = [
  ["All technologies", areas.map(({ id }) => id)],
  ["AI and data", ["ai-ml", "generative-ai", "llm", "rag", "langchain", "ai-agents"]],
  ["Electronics and IoT", ["electronics", "iot"]],
  ["Software and networks", ["full-stack", "system-design", "networking"]],
];
const questions = [
  ["Do I need an account to learn?", "The cheat sheets, virtual labs, roadmaps and interview guides are available without signing in. Bookmarks and progress are stored in this browser."],
  ["Where do the interactive courses open?", "The four curated courses open on their original websites in a new tab. Their progress and settings are managed by the original websites."],
  ["Do the labs run live AI models or hardware?", "The labs compute or simulate concepts in your browser using educational examples. Each lab describes its model and assumptions."],
  ["Can I print a cheat sheet?", "Choose Print or save as PDF on the cheat sheet. Your browser can send the guide to a printer or save a PDF."],
  ["What should I learn before building a project?", "Pick a technology page, complete its first exercise and try its recommended lab or course. The project link connects those skills to the catalogue."],
];

function HubHome() {
  const [technology, setTechnology] = useState(0);
  return <>
    <header className="hub-hero">
      <div className="ui-container">
        <Breadcrumbs items={[["Learning Hub"]]} />
        <div className="hub-hero__layout">
          <div className="hub-hero__copy">
            <p className="hub-kicker">Your technology learning space</p>
            <h1>Learn Technology <span>Beyond the Classroom</span></h1>
            <p className="marketing-lead">Explore interactive technical lessons, visual simulations, cheat sheets and practical learning resources across AI, machine learning, LLMs, RAG, IoT, electronics and software engineering.</p>
            <div className="marketing-actions"><Link to={`${hub}/resources`} className="ui-button">Explore Learning Resources <ArrowRight size={17} aria-hidden="true" /></Link><Link to={`${hub}/cheat-sheets`} className="ui-button ui-button--outline">Explore Cheat Sheets</Link></div>
          </div>
          <div className="hub-hero__image"><img src="/Images/learning-hub/workbench.webp"
            srcSet="/Images/learning-hub/workbench-small.webp 448w, /Images/learning-hub/workbench.webp 800w"
            sizes="(max-width: 47.99rem) 304px, (max-width: 70rem) 43vw, 496px"
            width="800" height="800" alt="Open notebook surrounded by a code editor, a circuit board and connected AI workflow blocks" fetchPriority="high" /></div>
        </div>
      </div>
    </header>
    <nav aria-label="Learning Hub sections" className="hub-section-nav"><div className="ui-container">
      {sections.map(([slug, title], index) => {
        const Icon = [BookOpen, Clipboard, FlaskConical, Map, BookOpen, Clipboard][index];
        return <Link key={slug} to={`${hub}/${slug}`}><Icon size={17} aria-hidden="true" />{title}</Link>;
      })}
    </div></nav>
    <RecentLearning />
    <Shelf title="Featured Interactive Learning" description="Explore visual courses in circuits, networks and system design on the creators’ original sites." items={externalCourses} to={`${hub}/interactive-learning`} linkLabel="Browse interactive courses" />
    <section className="ui-section marketing-tinted"><div className="ui-container">
      <SectionHeading title="Explore by Technology" description="Choose an area to find concepts, exercises and project connections." />
      <div className="hub-technology-filters" role="group" aria-label="Technology groups">
        {technologyGroups.map(([label], index) => <button key={label} type="button" aria-pressed={index === technology} onClick={() => setTechnology(index)}>{label}</button>)}
      </div>
      <div className="hub-area-grid">{areas.filter(({ id }) => technologyGroups[technology][1].includes(id)).map((area) => <Link to={area.path} key={area.id}>{area.title}<ArrowRight size={17} aria-hidden="true" /></Link>)}</div>
    </div></section>
    <Shelf title="Popular Cheat Sheets" items={["python", "rag", "arduino", "system-design"].map((id) => resourceById[id])} to={`${hub}/cheat-sheets`} linkLabel="Browse all cheat sheets" />
    <Shelf tinted title="Virtual Labs" description="Change one input and see what it does to the result." items={labs.slice(0, 4)} to={`${hub}/virtual-labs`} linkLabel="Browse all seven labs" />
    <Shelf title="Learning Roadmaps" items={roadmaps.filter(({ area }) => ["ai-ml", "rag", "iot", "full-stack"].includes(area))} to={`${hub}/roadmaps`} linkLabel="Compare all learning paths" />
    <section className="ui-section marketing-navy"><div className="ui-container marketing-split">
      <SectionHeading title="Apply Your Knowledge" description="Carry a lab concept into a prototype you can test, explain and demonstrate." />
      <ul className="hub-project-links">
        <li><Link to={topicPath("rag")}>Build a handbook question-answering tool <ArrowRight size={16} aria-hidden="true" /></Link></li>
        <li><Link to={topicPath("iot")}>Build a sensor and dashboard project <ArrowRight size={16} aria-hidden="true" /></Link></li>
        <li><Link to={topicPath("full-stack")}>Build a database-backed interface <ArrowRight size={16} aria-hidden="true" /></Link></li>
      </ul>
    </div></section>
    <section className="ui-section"><div className="ui-container marketing-split"><SectionHeading title="Learning Resources FAQ" /><Faq questions={questions} /></div></section>
  </>;
}

function Related({ sheetIds, docIds, project, labItems = [] }) {
  return <aside className="hub-related" aria-label="Related learning">
    {sheetIds.length > 0 && <div><h2>Related cheat sheets</h2><ul>{sheetIds.map((id) => <li key={id}><Link to={resourceById[id].path}>{resourceById[id].title}</Link></li>)}</ul></div>}
    {docIds.length > 0 && <div><h2>Official documentation</h2><ul>{docIds.map((id) => <li key={id}><Outlink url={sources[id][1]}>{sources[id][0]}</Outlink></li>)}</ul></div>}
    <div><h2>Put it into practice</h2><ul>
      {labItems.map((item) => <li key={item.id}>{item.path ? <Link to={item.path}>{item.title}</Link> : <Outlink url={item.url}>{item.title}</Outlink>}</li>)}
      <li><Link to={topicPath(project)}>Explore related student projects</Link></li>
    </ul></div>
  </aside>;
}

function CodeExample({ value, language }) {
  const [copyStatus, setCopyStatus] = useState("");
  const syntax = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|#[^\n]*|\/\/[^\n]*|\b(?:def|if|else|return|from|import|for|in|raise|let|const|async|await|function|type|void|int|SELECT|JOIN|WHERE|GROUP|FROM|ORDER|CASE|LIMIT|CREATE|AS)\b|\b\d+(?:\.\d+)?\b)/g;
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Select the code to copy it.");
    }
  }
  return <div className="hub-code">
    <div><span>{language}</span><button className="hub-text-button" type="button" onClick={copy}><Clipboard size={16} aria-hidden="true" /> Copy code</button><span role="status">{copyStatus}</span></div>
    <pre tabIndex={0} aria-label={`${language} example`}><code>{language === "text" ? value : value.split(syntax).map((token, index) => index % 2 ? <span key={index}>{token}</span> : token)}</code></pre>
  </div>;
}

function Sheet({ resource, area }) {
  const sections = [...resource.topics.map(([title]) => title), "Common mistakes", "Practice exercise"];
  const anchor = (index) => `reference-${index + 1}`;
  const related = [...labs.filter(({ sheet }) => sheet === resource.id), ...externalCourses.filter(({ area }) => area === resource.area)];
  return <section className="ui-section hub-article"><div className="ui-container hub-article__grid">
    <nav aria-label="On this page" className="hub-toc"><h2>On this page</h2><ul>{sections.map((title, index) => <li key={title}><a href={`#${anchor(index)}`}>{title}</a></li>)}</ul><p>Updated <time dateTime="2026-11-27">27 November 2026</time></p></nav>
    <div>
      {resource.topics.map(([title, explanation, code, language = resource.language], index) => <section id={anchor(index)} key={title}><h2>{title}</h2><p>{explanation}</p><CodeExample value={code} language={language} /></section>)}
      <details id={anchor(sections.length - 2)} open><summary>Common mistakes</summary><p>{resource.mistake}</p></details>
      <section id={anchor(sections.length - 1)}><h2>Practice exercise</h2><p>{resource.practice}</p></section>
      <Related sheetIds={resource.related} docIds={resource.docs} project={area.project} labItems={related} />
    </div>
  </div></section>;
}

function Steps({ area, roadmap }) {
  const progress = useHubProgress().progress[roadmap?.id];
  const done = progress?.done ?? [];
  const total = area.steps.length;
  const roadmapArea = area.id === "electronics" ? "iot" : area.id === "ai-agents" ? "langchain" : area.id;
  return <section className="ui-section hub-article"><div className="ui-container hub-reading">
    {area.prerequisite && <section><h2>Prerequisites</h2><p>{area.prerequisite}</p></section>}
    <section>
      <h2>{roadmap ? "Your learning path" : "What to practise"}</h2>
      {roadmap && <div className="hub-road-progress"><label htmlFor="roadmap-progress">{done.length} of {total} topics complete</label><progress id="roadmap-progress" value={done.length} max={total} /><p>Progress is stored in this browser.</p></div>}
      <ol className="hub-steps">
        {area.steps.map(([title, description, exercise], index) => <li key={title}>
          <p className="hub-kicker">{["Beginner", "Intermediate", "Advanced"][index]}</p>
          <h3>{title}</h3><p>{description}</p><p><strong>Exercise</strong> {exercise}</p>
          {roadmap && <label><input type="checkbox" checked={done.includes(index)} onChange={() => setProgress(roadmap.id, (previous) => {
            const before = previous.done ?? [];
            return { ...previous, done: before.includes(index) ? before.filter((item) => item !== index) : [...before, index] };
          })} /> Mark {title.toLowerCase()} complete</label>}
        </li>)}
      </ol>
    </section>
    <Related sheetIds={area.sheets} docIds={area.docs} project={area.project} labItems={[...labs, ...externalCourses].filter(({ area: id }) => [area.area || area.id, (area.area || area.id) === "ai-agents" ? "langchain" : null].includes(id))} />
    {!roadmap && roadmaps.some(({ area: id }) => id === roadmapArea) && <Link className="ui-button" to={`${hub}/roadmaps/${roadmapArea}`}>Follow the roadmap <ArrowRight size={17} aria-hidden="true" /></Link>}
  </div></section>;
}

function Detail({ resource }) {
  const area = areas.find(({ id }) => id === resource.area);
  const [sectionSlug, sectionTitle] = groups[resource.type];
  useEffect(() => { recordVisit(resource.id); }, [resource.id]);
  return <>
    <MarketingHeader title={resource.title} description={resource.description} crumbs={[["Learning Hub", hub], [sectionTitle, `${hub}/${sectionSlug}`], [resource.title]]}>
      <div className="hub-detail-actions">
        <BookmarkButton resource={resource} />
        {resource.type === "sheet" && <button className="ui-button ui-button--outline" type="button" onClick={() => window.print()}><Printer size={17} aria-hidden="true" />Print or save as PDF</button>}
      </div>
    </MarketingHeader>
    {resource.type === "sheet" && <Sheet resource={resource} area={area} />}
    {resource.type === "roadmap" && <Steps area={resource} roadmap={resource} />}
    {resource.type === "lab" && <section className="ui-section hub-article"><div className="ui-container hub-reading">
      <section><h2>Learning objective</h2><p>{resource.objective}</p><h2>How the model works</h2><p>{resource.concept}</p></section>
      <Suspense fallback={<p role="status">Loading the interactive lab…</p>}><LabRunner key={resource.id} lab={resource} /></Suspense>
      <section><h2>Try it in a project</h2><p>{resource.application}</p></section>
      <Related sheetIds={[resource.sheet]} docIds={resourceById[resource.sheet].docs} project={area.project} />
    </div></section>}
  </>;
}

function Section({ section }) {
  const [slug, title, description] = section;
  const type = Object.keys(groups).find((key) => groups[key][0] === slug);
  return <>
    <MarketingHeader title={title} description={description} crumbs={[["Learning Hub", hub], [title]]}>
      {type === "sheet" && <Link className="marketing-text-link" to="/cheatsheet">Open the original developer cheat sheets <ArrowRight size={16} aria-hidden="true" /></Link>}
    </MarketingHeader>
    {slug === "interview-preparation" ? <section className="ui-section hub-article"><div className="ui-container hub-reading">
      <h2>Practise with your own project</h2>
      {interview.map(([heading, explanation, question]) => <details key={heading}><summary>{heading}</summary><p>{explanation}</p><p><strong>Follow-up question</strong> {question}</p></details>)}
      <Related sheetIds={["ml-evaluation", "rag", "iot-protocols", "system-design"]} docIds={[]} project="final-year" />
    </div></section> : <Library key={slug} type={type} />}
    {slug === "interactive-learning" && <section className="ui-section marketing-tinted"><div className="ui-container"><SectionHeading title="Practise the concepts here" /><ResourceGrid items={labs.filter(({ id }) => ["lab-iot-communication", "lab-system-design"].includes(id))} /></div></section>}
  </>;
}

export default function LearningHub() {
  const path = normalisePath(useLocation().pathname);
  const resource = resourceByPath[path];
  const area = areaByPath[path];
  const section = sectionByPath[path];
  return <MarketingPage><div className={`hub-page${resource?.type === "sheet" ? " hub-page--sheet" : ""}`}>
    {path === hub && <HubHome />}
    {section && <Section section={section} />}
    {resource && <Detail key={path} resource={resource} />}
    {area && <><MarketingHeader title={area.title} description={area.description} crumbs={[["Learning Hub", hub], [area.title]]} /><Steps area={area} /></>}
  </div></MarketingPage>;
}
