import { ArrowRight, Bookmark, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { types } from "./catalog";
import { areaById } from "./paths";
import { externalUrl } from "./registry";
import { recordVisit, toggleSaved, useHubProgress } from "./useHubProgress";
import "./learning-hub.css";

export function Outlink({ url, children, ...props }) {
  return <a {...props} href={externalUrl(url)} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (opens in a new tab)</span></a>;
}

export function BookmarkButton({ resource }) {
  const saved = useHubProgress().saved.includes(resource.id);
  return <button type="button" className="hub-save" aria-pressed={saved} aria-label={`Bookmark ${resource.title}`} title={saved ? "Remove bookmark" : "Bookmark"} onClick={() => toggleSaved(resource.id)}><Bookmark size={19} fill={saved ? "currentColor" : "none"} aria-hidden="true" /></button>;
}

function Cover({ art }) {
  return <div className="hub-cover" data-art={art}>
    <svg viewBox="0 0 240 96" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {art === "circuit" && <><rect x="80" y="23" width="80" height="50" rx="7" /><rect x="108" y="37" width="24" height="21" rx="2" />{[32, 43, 54, 65].map((y) => <path key={y} d={`M59 ${y}h21m80 0h21`} />)}<path d="M92 62h8m40-28h8M120 37V28m0 30v10" /></>}
      {art === "rgb" && <><circle cx="106" cy="39" r="23" fill="#eabfbf" /><circle cx="135" cy="39" r="23" fill="#a9e4c7" /><circle cx="120" cy="63" r="23" fill="#b4c7ee" fillOpacity=".82" /></>}
      {["network", "agent"].includes(art) && <><path d="M67 46h36m34 0h36M120 29V15m0 48v18" /><rect x="103" y="29" width="34" height="34" rx="6" /><rect x="41" y="34" width="26" height="24" rx="6" /><rect x="173" y="34" width="26" height="24" rx="6" /><circle cx="120" cy="14" r="4" /><circle cx="120" cy="82" r="4" /><circle cx="120" cy="46" r="5" /></>}
      {art === "scale" && <><path d="M64 70h112m-104-4V22m10 37 30-8 21-19 27-6" /><rect x="87" y="64" width="11" height="6" /><rect x="111" y="55" width="11" height="15" /><rect x="135" y="45" width="11" height="25" /><rect x="159" y="35" width="11" height="35" /></>}
      {art === "rag" && <><rect x="54" y="24" width="32" height="48" rx="5" /><path d="M62 36h16m-16 10h16m-16 10h12m12-9h20m31 0h20" /><ellipse cx="121" cy="35" rx="15" ry="8" /><path d="M106 35v25c0 10 30 10 30 0V35m-30 12c0 10 30 10 30 0" /><rect x="157" y="28" width="31" height="38" rx="5" /><path d="M166 39h13m-13 9h13m-13 9h9" /></>}
      {art === "plot" && <><path d="M74 20v54h94M85 64l67-38" />{[[96, 50], [117, 54], [124, 35], [149, 29], [156, 44]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="currentColor" />)}</>}
      {art === "code" && <><rect x="71" y="23" width="98" height="50" rx="6" /><path d="M71 35h98m-60 10-8 8 8 8m22-16 8 8-8 8m-7-18-7 21" /><circle cx="80" cy="29" r="1" /><circle cx="87" cy="29" r="1" /></>}
    </svg>
  </div>;
}

const verbs = { interactive: "Start Learning", sheet: "Read cheat sheet", lab: "Open lab", roadmap: "View roadmap", docs: "Read documentation" };

export default function ResourceCard({ resource, reveal = 0 }) {
  const { id, title, description, path, url, type, format, art, area, difficulty, creatorName, creatorUrl } = resource;
  const progress = useHubProgress().progress[id];
  const label = type === "lab" ? progress?.complete ? "Revisit lab" : progress?.step > 0 ? "Continue lab" : verbs[type] : verbs[type];
  return <article className="hub-card" data-reveal={reveal}>
    <Cover art={art} />
    <div className="hub-card__body">
      <div className="hub-card__eyebrow">{areaById[area]?.title} <BookmarkButton resource={resource} /></div>
      <h3>{title}</h3>
      <p>{description}</p>
      <ul className="hub-tags"><li>{format || types[type]}</li>{url && <li>External</li>}{difficulty && <li>{difficulty}</li>}{type === "lab" && progress?.complete && <li>Completed</li>}</ul>
      {creatorName && <p className="hub-credit">Designed by <Outlink url={creatorUrl}>{creatorName}</Outlink></p>}
      {url
        ? <Outlink url={url} className="hub-card__link" onClick={() => recordVisit(id)}>{label}<ExternalLink size={16} aria-hidden="true" /></Outlink>
        : <Link to={path} className="hub-card__link">{label}<ArrowRight size={17} aria-hidden="true" /></Link>}
    </div>
  </article>;
}

export function ResourceGrid({ items }) {
  return <div className="hub-grid">{items.map((resource, index) => <ResourceCard key={resource.id} resource={resource} reveal={index % 4} />)}</div>;
}
