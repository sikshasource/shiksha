import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import openDialogFrom from "../../motion/openDialogFrom";
import Dialog from "../ui/Dialog";

export function DetailNavigation({ sections }) {
  const [current, setCurrent] = useState(sections[0]?.[0]);

  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      const active = entries.find(({ isIntersecting }) => isIntersecting);
      if (active) setCurrent(active.target.id);
    }, { rootMargin: "-76px 0px -65% 0px" });
    for (const [id] of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [sections]);

  return <nav className="project-section-nav" aria-label="On this project page">
    <ul>{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} aria-current={current === id ? "location" : undefined} onClick={() => setCurrent(id)}>{label}</a></li>)}</ul>
  </nav>;
}

export function ProjectWorkflow({ steps, notes = [] }) {
  const [active, setActive] = useState(0);

  return (
    <>
      <ol className="marketing-workflow">{steps.map((step, index) => (
        <li key={step}>{notes[index] ? <button type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
          <span>{index + 1}. {step}</span>{index < steps.length - 1 && <ArrowRight size={15} aria-hidden="true" />}
        </button> : <>{index + 1}. {step}{index < steps.length - 1 && <ArrowRight size={15} aria-hidden="true" />}</>}</li>
      ))}</ol>
      {notes.length > 0 && <div className="workflow-detail" aria-live="polite">
        <p key={active} className="marketing-result-update"><strong>{steps[active]}</strong><br />{notes[active]}</p>
      </div>}
    </>
  );
}

export function ProjectGallery({ title, images }) {
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);
  const image = images[selected ?? 0];
  const cover = images[0];

  function move(amount) {
    setSelected((index) => ((index ?? 0) + images.length + amount) % images.length);
  }

  return (
    <>
      <figure className="marketing-figure">
        <button type="button" className="project-gallery-cover" aria-haspopup="dialog" aria-label={`Open image preview for ${title}`} onClick={(event) => openDialogFrom(event, () => { setSelected(0); setOpen(true); })}>
          <img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} />
          <span><Maximize2 size={19} aria-hidden="true" /></span>
        </button>
        <figcaption>Interface preview from the repository.</figcaption>
      </figure>
      <Dialog open={open} onClose={() => setOpen(false)} dismissOnBackdrop className="project-gallery-dialog" aria-label={`${title} image preview`} onKeyDown={(event) => {
        if (images.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}>
        <div className="project-gallery-toolbar">
          <strong>{title}</strong>
          <button type="button" className="ui-button ui-button--outline" aria-label="Close image preview" onClick={() => setOpen(false)}><X size={18} aria-hidden="true" /></button>
        </div>
        <figure>
          {selected !== null && <img key={image.src} className="marketing-result-update" src={image.src} alt={image.alt} width={image.width} height={image.height} />}
          <figcaption role="status">{image.alt}</figcaption>
        </figure>
        {images.length > 1 && <div className="project-gallery-toolbar">
          <button type="button" className="ui-button ui-button--outline" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft size={17} aria-hidden="true" /></button>
          <span>{(selected ?? 0) + 1} of {images.length}</span>
          <button type="button" className="ui-button ui-button--outline" aria-label="Next image" onClick={() => move(1)}><ArrowRight size={17} aria-hidden="true" /></button>
        </div>}
      </Dialog>
    </>
  );
}
