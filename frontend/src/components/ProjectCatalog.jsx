import { useId } from "react";
import { ArrowRight, Search } from "lucide-react";
import NavBar from "./NavBar";
import Footer from "./Footer";
import Surface from "./ui/Surface";

function ProjectCard({ project, metadata, onBuy }) {
  return (
    <Surface className="catalog-card">
      <div className="catalog-card__body">
        <ul className="catalog-card__meta" aria-label="Project attributes">
          {metadata.map((value) => <li key={value}>{value}</li>)}
        </ul>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="catalog-card__actions">
          <button type="button" className="ui-button" onClick={() => onBuy(project)}>Enquire about this project <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </div>
    </Surface>
  );
}

export function CatalogFilter({ label, value, onChange, children }) {
  const fieldId = useId();
  return <div className="catalog-filter"><label htmlFor={fieldId}>{label}</label><select id={fieldId} value={value} onChange={(event) => onChange(event.target.value)}>{children}</select></div>;
}

export default function ProjectCatalog({ title, description, projects, getMetadata, onClear, onBuy, children }) {
  return (
    <>
      <NavBar />
      <main id="main-content" tabIndex={-1} className="catalog">
        <header className="catalog-intro">
          <div className="ui-container"><h1>{title}</h1><p>{description}</p></div>
        </header>
        <section className="ui-container catalog-results" aria-labelledby="catalog-results-title">
          <div className="catalog-toolbar">
            <div><h2 id="catalog-results-title">Project catalog</h2><p role="status">{projects.length} {projects.length === 1 ? "project" : "projects"}</p></div>
            <div className="catalog-filters">{children}</div>
          </div>
          {projects.length ? (
            <div className="catalog-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} metadata={getMetadata(project)} onBuy={onBuy} />)}</div>
          ) : (
            <Surface className="catalog-empty">
              <Search size={26} aria-hidden="true" />
              <h3>No projects found</h3>
              <p>Try adjusting your filters to find what you’re looking for.</p>
              <button type="button" className="ui-button ui-button--outline" onClick={onClear}>Clear all filters</button>
            </Surface>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
