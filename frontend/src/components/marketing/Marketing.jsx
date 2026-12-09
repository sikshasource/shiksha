import { ArrowRight, ChevronRight, FileText, Plus } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Surface from "../ui/Surface";
import NavBar from "../NavBar";
import Footer from "../Footer";
import { enquiryPath, processSteps } from "../../content/services";
import { detailBySlug, projectPath } from "../../content/projects";
import { guidePath } from "../../content/guides";
import { topicById, topicPath } from "../../content/topics";
import useReveal from "../../motion/useReveal";
import "./marketing.css";

export function MarketingPage({ children }) {
  const { pathname } = useLocation();
  const root = useReveal(pathname);
  return <><NavBar /><main ref={root} id="main-content" tabIndex={-1} className="marketing">{children}</main><Footer /></>;
}

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumbs" className="marketing-crumbs">
      <ol>
        <li><Link to="/">Home</Link></li>
        {items.map(([label, path]) => (
          <li key={label}><ChevronRight size={14} aria-hidden="true" />{path ? <Link to={path}>{label}</Link> : <span aria-current="page">{label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function MarketingHeader({ title, description, crumbs = [[title]], children }) {
  return (
    <header className="marketing-header">
      <div className="ui-container">
        <Breadcrumbs items={crumbs} />
        <h1>{title}</h1>
        <p className="marketing-lead">{description}</p>
        {children}
      </div>
    </header>
  );
}

export function SectionHeading({ title, description }) {
  return <div className="marketing-section-heading" data-reveal><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export function EnquiryLink({ project, children = "Discuss your project", outline = false }) {
  const to = project ? `${enquiryPath}?project=${encodeURIComponent(project)}#enquiry` : `${enquiryPath}#enquiry`;
  return <Link to={to} className={`ui-button${outline ? " ui-button--outline" : ""}`}>{children}<ArrowRight size={17} aria-hidden="true" /></Link>;
}

export function ProjectTile({ project, reveal = 0 }) {
  const topic = topicById[project.topic];
  const hasDetail = Boolean(detailBySlug[project.slug]);
  return (
    <Surface data-reveal={reveal} className={`marketing-tile${project.image ? " marketing-tile--preview" : ""}`}>
      {project.image && <img src={`/Images/previews/${project.image}.webp`} alt={project.alt} width="560" height="310" loading="lazy" decoding="async" />}
      <div className="marketing-tile__body">
        <p className={`marketing-status${project.status === "Repository example" ? " marketing-status--example" : ""}`}>{project.status}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="marketing-chips" aria-label="Project attributes">
          {[topic?.short, project.difficulty, ...project.stack].filter(Boolean).slice(0, 5).map((label) => <li key={label}>{label}</li>)}
        </ul>
        <div className="marketing-tile__actions">
          {hasDetail && <Link to={projectPath(project.slug)} className="marketing-text-link" aria-label={`View project: ${project.title}`}>View project <ArrowRight size={16} aria-hidden="true" /></Link>}
          <Link to={`${enquiryPath}?project=${encodeURIComponent(project.title)}#enquiry`} className="marketing-text-link" aria-label={`Enquire about ${project.title}`}>Enquire</Link>
        </div>
      </div>
    </Surface>
  );
}

export function TopicLinks({ ids }) {
  return (
    <div className="marketing-grid">
      {ids.map((id, index) => {
        const topic = topicById[id];
        return <Link key={id} data-reveal={index % 3} to={topicPath(id)} className="ui-card ui-card--interactive marketing-topic">
          <h3>{topic.short}</h3><p>{topic.description}</p><span className="marketing-text-link">Explore {topic.short.toLowerCase()} <ArrowRight size={16} aria-hidden="true" /></span>
        </Link>;
      })}
    </div>
  );
}

export function GuideLinks({ guides }) {
  return <div className="marketing-grid">{guides.map((guide, index) => (
    <Link key={guide.slug} data-reveal={index % 3} to={guidePath(guide.slug)} className="ui-card ui-card--interactive marketing-topic">
      <FileText size={21} className="marketing-icon" aria-hidden="true" />
      <h3>{guide.title}</h3><p>{guide.description}</p><span className="marketing-text-link">Read guide <ArrowRight size={16} aria-hidden="true" /></span>
    </Link>
  ))}</div>;
}

export function ProcessSteps() {
  const [active, setActive] = useState(0);
  return <ol className="marketing-steps" data-reveal>{processSteps.map(([title, description], index) => (
    <li key={title} data-step-active={active === index} data-step-complete={active > index}>
      <span aria-hidden="true" className="marketing-step-number">{String(index + 1).padStart(2, "0")}</span>
      <div><h3><button type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{title}</button></h3><p>{description}</p></div>
    </li>
  ))}</ol>;
}

export function Faq({ questions }) {
  return <div className="marketing-faq" data-reveal>{questions.map(([question, answer]) => (
    <details key={question}><summary>{question}<Plus size={18} aria-hidden="true" /></summary><p>{answer}</p></details>
  ))}</div>;
}

export function Closing({ title = "Ready to turn your project idea into reality?", description = "Share your requirements and take the next step towards building a project you can explain." }) {
  return (
    <section className="marketing-closing">
      <div className="ui-container">
        <div data-reveal><h2>{title}</h2><p>{description}</p></div>
        <div className="marketing-actions"><EnquiryLink outline /><Link className="ui-button ui-button--inverse" to="/projects">Explore project ideas</Link></div>
      </div>
    </section>
  );
}
