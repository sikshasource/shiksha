import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { BookOpen, ChevronDown, Code, Cpu, FileText, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Dialog from "./ui/Dialog";
import openDialogFrom from "../motion/openDialogFrom";
import { topics, topicPath } from "../content/topics";
import { hub, sections } from "../features/learning-hub/catalog";
import "./navigation.css";

const groups = [
  { id: "technology", label: "Technology Domains", items: topics.slice(0, 7).map(({ id, short }) => ({ path: topicPath(id), title: short, icon: Cpu })) },
  { id: "learning", label: "Learning Hub", items: [
    { path: hub, title: "Learning Hub overview", icon: BookOpen },
    ...sections.map(([slug, title]) => ({ path: `${hub}/${slug}`, title, icon: BookOpen })),
  ] },
  { id: "resources", label: "Resources", items: [
    { path: "/blog", title: "Learning guides", icon: BookOpen },
    { path: "/cheatsheet", title: "Cheat sheets", icon: Code },
    { path: "/ats-resume", title: "ATS-friendly resume", icon: FileText },
  ] },
];
const secondaryLinks = [
  ["/by-degree", "Browse by degree"], ["/by-domain", "Browse by domain"], ["/by-technology", "Browse by stack"],
];

function GroupLinks({ items, onNavigate }) {
  return <ul>{items.map(({ path, title, detail, icon }) => {
    const Icon = icon;
    const content = <><Icon size={18} aria-hidden="true" /><span>{title}{detail && <small>{detail}</small>}</span></>;
    return <li key={title}>{path ? <NavLink to={path} onClick={onNavigate}>{content}</NavLink> : <span>{content}</span>}</li>;
  })}</ul>;
}

function AccountActions({ onNavigate }) {
  const { user, userToken, logout } = useAuth();
  const emailName = user?.email?.split("@")[0].replace(/[0-9._]/g, "");
  const displayName = user?.firstName || user?.name || (emailName && emailName[0].toUpperCase() + emailName.slice(1)) || "User";

  return userToken ? (
    <div className="site-nav__account">
      <NavLink to="/profile" onClick={onNavigate} className="site-nav__profile"><span aria-hidden="true">{displayName.charAt(0)}</span><strong>{displayName}</strong></NavLink>
      <button type="button" onClick={() => { logout(); onNavigate?.(); }}>Sign out</button>
    </div>
  ) : (
    <div className="site-nav__account">
      <NavLink to="/LogIn" onClick={onNavigate}>Sign in</NavLink>

    </div>
  );
}

export default function NavBar() {
  const location = useLocation();
  const [disclosure, setDisclosure] = useState(null);
  const [drawer, setDrawer] = useState(null);
  const nav = useRef(null);
  const header = useRef(null);
  const sentinel = useRef(null);
  const openGroup = disclosure?.key === location.key ? disclosure.id : null;
  const drawerOpen = drawer === location.key;

  useEffect(() => {
    const onPointerDown = (event) => {
      if (!event.target.closest?.("[data-site-group]") || !nav.current?.contains(event.target)) setDisclosure(null);
    };
    const desktop = window.matchMedia("(min-width: 82rem)");
    const onResize = (event) => { if (event.matches) setDrawer(null); };
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onResize);
    };
  }, []);

  useEffect(() => {
    if (!window.IntersectionObserver || !sentinel.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (header.current) header.current.dataset.scrolled = String(!entry.isIntersecting);
    });
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, []);

  function closeDrawer() { setDrawer(null); }
  function closeGroup() { setDisclosure(null); }

  return (
    <>
      <a href="#main-content" className="site-skip">Skip to content</a>
      <span className="pointer-events-none absolute top-0 h-1 w-px" ref={sentinel} aria-hidden="true" />
      <header className="site-header" ref={header}>
        <nav className="ui-container site-nav" aria-label="Primary" ref={nav} onKeyDown={(event) => {
          if (event.key === "Escape" && openGroup) {
            event.preventDefault();
            event.currentTarget.querySelector(`[aria-controls="nav-${openGroup}"]`)?.focus();
            closeGroup();
          }
        }} onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeGroup();
        }}>
          <NavLink to="/" onClick={closeGroup} aria-label="Shiksha Source home"><img src="/Images/header-logo.webp" width="498" height="166" alt="Shiksha Source" /></NavLink>
          <div className="site-nav__desktop">
            <NavLink to="/" end onClick={closeGroup}>Home</NavLink>
            <NavLink to="/projects" end onClick={closeGroup}>Explore Projects</NavLink>
            {groups.map(({ id, label, items }) => (
              <div key={id} className="site-nav__parent" data-site-group>
                <button type="button" aria-controls={`nav-${id}`} aria-expanded={openGroup === id} data-current={items.some((item) => item.path === location.pathname || location.pathname.startsWith(`${item.path}/`))} onKeyDown={(event) => {
                  if (event.key !== "ArrowDown") return;
                  event.preventDefault();
                  setDisclosure({ key: location.key, id });
                  requestAnimationFrame(() => nav.current?.querySelector(`#nav-${id} a`)?.focus());
                }} onClick={() => setDisclosure(openGroup === id ? null : { key: location.key, id })}>
                  {label}<ChevronDown size={15} aria-hidden="true" />
                </button>
                <div id={`nav-${id}`} className="site-nav__dropdown" data-open={openGroup === id} inert={openGroup !== id}>
                  <GroupLinks items={items} onNavigate={closeGroup} />
                </div>
              </div>
            ))}
            <NavLink to="/custom-project-development" onClick={closeGroup}>Custom Projects</NavLink>
            <NavLink to="/how-it-works" onClick={closeGroup}>How It Works</NavLink>
            <NavLink to="/aboutus" onClick={closeGroup}>About Us</NavLink>
          </div>
          <div className="site-nav__desktop"><AccountActions onNavigate={closeGroup} /><NavLink to="/custom-project-development#enquiry" className="ui-button">Discuss your project</NavLink></div>
          <button className="site-nav__toggle" type="button" aria-label="Open navigation" aria-expanded={drawerOpen} aria-controls="site-navigation-drawer" onClick={(event) => openDialogFrom(event, () => setDrawer(location.key))}><span className="site-nav__toggle-icon" aria-hidden="true"><span /><span /><span /></span></button>
        </nav>
      </header>
      <Dialog open={drawerOpen} onClose={closeDrawer} id="site-navigation-drawer" aria-labelledby="site-navigation-title" className="site-drawer" dismissOnBackdrop>
        <div className="site-drawer__header"><strong id="site-navigation-title">Navigation</strong><button type="button" aria-label="Close navigation" onClick={closeDrawer}><X size={23} aria-hidden="true" /></button></div>
        <nav aria-label="Mobile">
          <NavLink to="/" end onClick={closeDrawer}>Home</NavLink>
          <NavLink to="/projects" end onClick={closeDrawer}>Explore projects</NavLink>
          <NavLink to="/custom-project-development" onClick={closeDrawer}>Custom projects</NavLink>
          <NavLink to="/how-it-works" onClick={closeDrawer}>How it works</NavLink>
          <NavLink to="/custom-project-development#enquiry" className="ui-button" onClick={closeDrawer}>Discuss your project</NavLink>
          {groups.map(({ id, label, items }) => <div className="site-drawer__group" key={id}><p>{label}</p><GroupLinks items={items} onNavigate={closeDrawer} /></div>)}
          <NavLink to="/aboutus" onClick={closeDrawer}>About us</NavLink>
          <div className="site-drawer__group"><p>Catalogue filters</p><ul>{secondaryLinks.map(([to, label]) => <li key={to}><NavLink to={to} onClick={closeDrawer}>{label}</NavLink></li>)}</ul></div>
          <AccountActions onNavigate={closeDrawer} />
          <NavLink to="/signup" onClick={closeDrawer}>Create an account</NavLink>
        </nav>
      </Dialog>
    </>
  );
}
