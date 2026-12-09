import { ArrowRight, Search } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SectionHeading } from "../../components/marketing/Marketing";
import { externalCourses, hub, types } from "./catalog";
import { areas } from "./paths";
import { matchesResource, resourceById, resources } from "./registry";
import { ResourceGrid } from "./ResourceCard";
import { useHubProgress } from "./useHubProgress";
import useManagedReferences from "./useManagedReferences";

const pageSize = 24;
const emptyFilters = { type: "", area: "", origin: "", difficulty: "" };
const typesOptions = Object.entries(types);
const areasOptions = areas.map(({ id, title }) => [id, title]);
const originOptions = [["internal", "Shiksha Source"], ["external", "External resources"]];

function Filter({ name, value, options, onChange }) {
  const id = useId();
  return <div className="hub-filter"><label htmlFor={id}>{name}</label><select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
    <option value="">All</option>
    {options.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
  </select></div>;
}

export function Library({ type = "", id = "resource-library" }) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({ ...emptyFilters, type });
  const [savedOnly, setSavedOnly] = useState(false);
  const [limit, setLimit] = useState(pageSize);
  const results = useRef(null);
  const { saved } = useHubProgress();
  const update = (key) => (value) => {
    setLimit(pageSize);
    setFilters((previous) => ({ ...previous, [key]: value }));
  };
  const managed = useManagedReferences(!type);
  const items = [...resources, ...managed].filter((resource) => (!savedOnly || saved.includes(resource.id)) && matchesResource(resource, query, filters));
  const difficultyOptions = [...new Set(resources.filter((resource) => !type || resource.type === type).map(({ difficulty }) => difficulty).filter(Boolean))].map((level) => [level, level]);

  function showMore() {
    setLimit(limit + pageSize);
    requestAnimationFrame(() => {
      results.current?.querySelectorAll(".hub-card__link")[limit]?.focus();
    });
  }

  function reset() {
    setQuery("");
    setFilters({ ...emptyFilters, type });
    setSavedOnly(false);
    setLimit(pageSize);
  }

  return <section className="ui-section hub-library" id={id} aria-labelledby={`${id}-title`}>
    <div className="ui-container">
      <h2 id={`${id}-title`}>Find a resource</h2>
      <form onSubmit={(event) => event.preventDefault()} className="hub-filters" role="search" aria-label="Learning resources">
        <label className="hub-search">Search <span><Search size={18} aria-hidden="true" /><input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setLimit(pageSize); }} placeholder="Try Arduino, RAG or Python" /></span></label>
        <div className="hub-filter-grid">
          {!type && <Filter name="Resource type" value={filters.type} options={typesOptions} onChange={update("type")} />}
          <Filter name="Technology" value={filters.area} options={areasOptions} onChange={update("area")} />
          {!type && <Filter name="Source" value={filters.origin} options={originOptions} onChange={update("origin")} />}
          {difficultyOptions.length > 0 && <Filter name="Verified difficulty" value={filters.difficulty} options={difficultyOptions} onChange={update("difficulty")} />}
        </div>
        <div className="hub-filter-actions">
          <label><input type="checkbox" checked={savedOnly} onChange={(event) => { setSavedOnly(event.target.checked); setLimit(pageSize); }} /> Bookmarked only</label>
          <button className="hub-text-button" type="button" onClick={reset}>Clear filters</button>
        </div>
      </form>
      <p className="hub-count" role="status">{items.length} {items.length === 1 ? "resource" : "resources"} found</p>
      {items.length > 0 ? <div ref={results}><ResourceGrid items={items.slice(0, limit)} /></div> : <div className="hub-empty"><h3>No matching resources</h3><p>Try a broader technology term or clear your filters.</p><button className="ui-button ui-button--outline" type="button" onClick={reset}>Clear filters</button></div>}
      {items.length > limit && <button className="ui-button ui-button--outline hub-show-more" type="button" onClick={showMore}>Show more resources</button>}
    </div>
  </section>;
}

export function Shelf({ title, description, items, to, linkLabel, tinted = false, id }) {
  return <section id={id} className={`ui-section${tinted ? " marketing-tinted" : ""}`}>
    <div className="ui-container">
      <SectionHeading title={title} description={description} />
      <ResourceGrid items={items} />
      {to && <Link to={to} className="marketing-text-link marketing-more">{linkLabel}<ArrowRight size={17} aria-hidden="true" /></Link>}
    </div>
  </section>;
}

export function RecentLearning() {
  const { recent, saved, progress } = useHubProgress();
  const ids = [...new Set([...Object.keys(progress).filter((id) => resourceById[id]?.type === "lab" && !progress[id]?.complete && progress[id]?.step > 0), ...saved, ...recent])];
  const managed = useManagedReferences(ids.some((id) => id.startsWith("managed-")));
  const items = ids.map((id) => resourceById[id] ?? managed.find((item) => item.id === id)).filter(Boolean).slice(0, 4);
  if (!items.length) return null;
  return <Shelf title="Pick up where you left off" description="Recent activity, bookmarks and lab progress are stored in this browser." items={items} to={`${hub}/resources`} linkLabel="Search all learning resources" />;
}

export function HomeLearning() {
  return <section className="ui-section hub-home-feature" aria-labelledby="home-learning-title">
    <div className="ui-container">
      <div className="marketing-section-heading" data-reveal><h2 id="home-learning-title">Learn Before You Build</h2>
      <p>Strengthen your technical understanding with interactive learning experiences, practical cheat sheets and visual technology resources designed for students and aspiring developers.</p></div>
      <ResourceGrid items={externalCourses} />
      <div className="marketing-actions hub-feature-actions">
        <Link to={hub} className="ui-button">Explore Learning Hub <ArrowRight size={17} aria-hidden="true" /></Link>
        <Link to={`${hub}/cheat-sheets`} className="ui-button ui-button--outline">Browse Cheat Sheets</Link>
      </div>
    </div>
  </section>;
}
