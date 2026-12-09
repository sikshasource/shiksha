import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import { whatsappUrl } from "../content/services";

const linkGroups = [
  ["Explore projects", [["Project catalogue", "/projects"], ["Browse by domain", "/by-domain"], ["Browse by degree", "/by-degree"], ["Browse by stack", "/by-technology"], ["Final-year projects", "/final-year-projects"], ["Mini projects", "/mini-projects"]]],
  ["Guidance and resources", [["Custom projects", "/custom-project-development"], ["Project mentorship", "/project-mentorship"], ["How it works", "/how-it-works"], ["Learning guides", "/blog"], ["About Shiksha Source", "/aboutus"]]],
];

export default function Footer() {
  return (
    <footer className="site-footer bg-slate-50 text-slate-600 border-t border-slate-200">
      <div className="ui-container py-12 lg:py-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Link to="/" aria-label="Shiksha Source home"><img src="/Images/header-logo.webp" alt="Shiksha Source" width="498" height="166" loading="lazy" className="w-40 object-contain" /></Link>
          <p className="text-sm leading-relaxed">Practical technology project development and mentorship for students across India.</p>
          <div className="flex gap-2 text-xl">
            <a aria-label="Instagram" href="https://www.instagram.com/shikshasource?igsh=ZmJ4eDVvdHY1OXpk" className="grid min-h-11 min-w-11 place-items-center rounded-lg border border-slate-200 hover:text-blue-600"><FaInstagram /></a>
            <a aria-label="WhatsApp" href={whatsappUrl} target="_blank" rel="noreferrer" className="grid min-h-11 min-w-11 place-items-center rounded-lg border border-slate-200 hover:text-blue-600"><FaWhatsapp /></a>
          </div>
        </div>
        {linkGroups.map(([title, links]) => <div key={title}>
          <p className="mb-4 text-sm font-bold text-slate-900">{title}</p>
          <ul className="space-y-2.5 text-sm">{links.map(([label, to]) => <li key={to}><Link className="hover:text-blue-600 hover:underline" to={to}>{label}</Link></li>)}</ul>
        </div>)}
        <div className="space-y-3 text-sm">
          <p className="font-bold text-slate-900">Contact and account</p>
          <p><a className="hover:underline" href="tel:+919482384644">+91 94823 84644</a></p>
          <Link className="block hover:text-blue-600 hover:underline" to="/contact">Contact our team</Link>
          <div className="flex flex-wrap gap-3"><Link className="hover:underline" to="/LogIn">Sign in</Link><Link className="hover:underline" to="/signup">Create an account</Link></div>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="ui-container py-5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <p>© {new Date().getFullYear()} Shiksha Source</p>
          <div className="flex flex-wrap gap-4"><Link className="hover:underline" to="/privacy-policy">Privacy information</Link><Link className="hover:underline" to="/terms-and-conditions">Project terms information</Link></div>
        </div>
      </div>
    </footer>
  );
}
