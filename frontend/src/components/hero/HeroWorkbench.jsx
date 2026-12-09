import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { topicPath } from "../../content/topics";
import "./hero-workbench.css";

const fineMotion = "(min-width: 58rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const technologies = [
  { label: "AI / ML", route: "ai-ml", object: "processor", hint: "Build intelligent predictive systems." },
  { label: "Generative AI", route: "llm" },
  { label: "LLM", route: "llm", object: "conversation", hint: "Develop generative AI applications." },
  { label: "RAG", route: "rag", object: "retrieval", hint: "Build AI applications that retrieve relevant evidence." },
  { label: "LangChain", route: "ai-agent", object: "workflow", hint: "Connect tools and create agent workflows." },
  { label: "IoT", route: "iot", object: "microcontroller", hint: "Connect sensors, devices and software." },
];

const assetDir = "/Images/hero";
const transparentPixel = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAAAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
const art = {
  workstation: [850, 566],
  processor: [280, 205],
  conversation: [270, 184],
  retrieval: [330, 246],
  workflow: [270, 115],
  microcontroller: [300, 202],
};
const byObject = new Map(technologies.map((technology) => [technology.object, technology]));

export function HeroTechnologyLinks() {
  return (
    <ul className="learning-hero__topics" aria-label="Technologies">
      {technologies.map(({ label, route }) => (
        <li key={label}><span>{label}</span><Link to={topicPath(route)}>{label}</Link></li>
      ))}
    </ul>
  );
}

function Artwork({ name, alt = "" }) {
  const [width, height] = art[name];
  const primary = name === "workstation";
  return (
    <picture>
      <source media="(max-width: 57.999rem)" srcSet={transparentPixel} />
      <img src={`${assetDir}/${name}.webp`} width={width} height={height} alt={alt} decoding={primary ? undefined : "async"} fetchPriority={primary ? "high" : "low"} />
    </picture>
  );
}

function OrbitObject({ name }) {
  const { label, route, hint } = byObject.get(name);
  return (
    <div className={`workbench-object workbench-object--${name}`}
      onPointerLeave={(event) => delete event.currentTarget.dataset.hintDismissed}
      onBlur={(event) => delete event.currentTarget.dataset.hintDismissed}>
      <div className="workbench-object__float">
        <Artwork name={name} />
        <Link className="workbench-object__link" to={topicPath(route)} aria-describedby={`workbench-${name}-hint`}>
          <span>{label}<ArrowUpRight size={13} aria-hidden="true" /></span>
        </Link>
        <span className="workbench-object__hint" id={`workbench-${name}-hint`}>{hint}</span>
      </div>
    </div>
  );
}

export default function HeroWorkbench() {
  const stage = useRef(null);
  const controller = useRef(null);
  const pausedPreference = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    function dismissHint(event) {
      if (event.key !== "Escape") return;
      for (const object of stage.current?.querySelectorAll(".workbench-object:is(:hover, :focus-within)") ?? []) {
        object.dataset.hintDismissed = "true";
      }
    }

    document.addEventListener("keydown", dismissHint);
    return () => document.removeEventListener("keydown", dismissHint);
  }, []);

  useEffect(() => {
    const capability = window.matchMedia(fineMotion);
    let revision = 0;

    async function syncCapability() {
      const ticket = ++revision;
      controller.current?.destroy();
      controller.current = null;
      if (!capability.matches || !window.IntersectionObserver || navigator.connection?.saveData) return;
      try {
        const { attachHeroMotion } = await import("./heroMotion");
        if (ticket !== revision || !stage.current) return;
        controller.current = attachHeroMotion(stage.current);
        controller.current.setPaused(pausedPreference.current);
      } catch {
        // The prerendered artwork and links work even when the motion chunk cannot load.
      }
    }

    syncCapability();
    capability.addEventListener("change", syncCapability);
    return () => {
      revision++;
      capability.removeEventListener("change", syncCapability);
      controller.current?.destroy();
      controller.current = null;
    };
  }, []);

  function toggleMotion() {
    const next = !pausedPreference.current;
    pausedPreference.current = next;
    controller.current?.setPaused(next);
    setPaused(next);
  }

  return (
    <figure className="hero-workbench">
      <div className="hero-workbench__stage" ref={stage}>
        <div className="workbench-plane workbench-plane--atmosphere" data-depth=".23" aria-hidden="true">
          <div className="workbench-floor" />
          <svg className="workbench-orbits" viewBox="0 0 720 570" preserveAspectRatio="none">
            <ellipse cx="360" cy="319" rx="281" ry="140" transform="rotate(-17 360 319)" />
            <ellipse cx="360" cy="319" rx="301" ry="118" transform="rotate(15 360 319)" />
            <path className="workbench-flow" d="M 120,157 Q 209,227 320,300 T 562,470 M 584,158 Q 496,248 393,267 T 136,475" />
            <circle cx="119" cy="155" r="3" /><circle cx="582" cy="158" r="3" /><circle cx="565" cy="466" r="3" /><circle cx="135" cy="474" r="3" />
          </svg>
        </div>
        <picture className="hero-workbench__compact">
          <source media="(min-width: 58rem)" srcSet={transparentPixel} />
          <img src={`${assetDir}/workbench-compact.webp`} width="560" height="439" alt="Illustration of a development laptop surrounded by an AI processor, conversation bubbles, documents, connected nodes and an IoT board" fetchPriority="high" />
        </picture>
        <div className="workbench-plane workbench-plane--back" data-depth=".55">
          <OrbitObject name="processor" />
          <OrbitObject name="retrieval" />
          <OrbitObject name="conversation" />
        </div>
        <div className="workbench-plane workbench-plane--center" data-depth=".8">
          <div className="workbench-object workbench-object--workstation">
            <div className="workbench-object__float">
              <Artwork name="workstation" alt="Illustration of an open silver development laptop with a navy code editor and a model graph on screen" />
            </div>
          </div>
        </div>
        <div className="workbench-plane workbench-plane--front" data-depth="1">
          <OrbitObject name="microcontroller" />
          <OrbitObject name="workflow" />
        </div>
        <button className="hero-workbench__motion" type="button" onClick={toggleMotion} aria-label={paused ? "Resume scene motion" : "Pause scene motion"} title={paused ? "Resume scene motion" : "Pause scene motion"}>
          {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
        </button>
      </div>
    </figure>
  );
}
