import { Link } from "react-router-dom";
import { Closing, MarketingHeader, MarketingPage, SectionHeading } from "../components/marketing/Marketing";

export default function AboutUs() {
  return (
    <MarketingPage>
      <MarketingHeader title="About Shiksha Source" description="We help students across India develop, test, document and explain technology projects." />
      <section className="ui-section ui-container marketing-split">
        <article className="marketing-prose">
          <h2>Build something you can explain</h2>
          <p>A project is a chance to learn how ideas turn into working software or hardware. We help students compare technologies, work through implementation decisions and prepare evidence for a demonstration.</p>
          <h2>Who we work with</h2>
          <p>Project discussions are open to engineering, BCA, MCA and diploma students, as well as teams preparing prototypes and institutions exploring guidance for their students.</p>
          <h2>Academic integrity</h2>
          <p>Students should contribute to their projects, disclose outside help as required by their institution and be ready to explain their own technical decisions.</p>
        </article>
        <aside className="ui-card marketing-aside">
          <h2>Explore the platform</h2>
          <p>Compare project examples, read learning guides or discuss the support your project needs.</p>
          <ul className="mt-4"><li><Link className="marketing-text-link" to="/projects">Explore the project catalogue</Link></li><li><Link className="marketing-text-link" to="/project-mentorship">See mentorship topics</Link></li><li><Link className="marketing-text-link" to="/contact">Contact our team</Link></li></ul>
        </aside>
      </section>
      <section className="ui-section marketing-tinted"><div className="ui-container"><SectionHeading title="What happens before you start" description="Agree on the scope, expected deliverables, equipment, third-party services and any costs before making a commitment." /><Link className="ui-button ui-button--outline" to="/how-it-works">See how it works</Link></div></section>
      <Closing />
    </MarketingPage>
  );
}
