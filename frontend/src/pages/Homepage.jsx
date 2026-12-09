import { ArrowRight, Boxes, Check, Code2, FileText, GraduationCap, Lightbulb, Presentation } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Closing, EnquiryLink, Faq, GuideLinks, MarketingPage, ProcessSteps, ProjectTile, SectionHeading, TopicLinks,
} from "../components/marketing/Marketing";
import HeroWorkbench, { HeroTechnologyLinks } from "../components/hero/HeroWorkbench";
import { HomeLearning } from "../features/learning-hub/HubCollections";
import Surface from "../components/ui/Surface";
import { featuredProjects } from "../content/projects";
import { guides } from "../content/guides";
import { homeFaq, learningServices } from "../content/services";
import { topics, topicPath } from "../content/topics";

const serviceIcons = [Boxes, Lightbulb, Code2, FileText, GraduationCap, Presentation];
const studentPaths = [
  ["BE and BTech", "/by-degree", "Compare projects by degree and semester."],
  ["BCA and MCA", "/by-degree", "Find software and data project ideas for your course."],
  ["Diploma", topicPath("mini"), "Start with a small, testable prototype."],
  ["Final-year engineering", topicPath("final-year"), "Plan a capstone around your department’s rubric."],
  ["Mini projects", topicPath("mini"), "Scope a focused experiment or application."],
  ["Electronics and IoT", topicPath("iot"), "Explore embedded and connected-device projects."],
];

export default function Homepage() {
  return (
    <MarketingPage>
      <section className="learning-hero" aria-labelledby="home-title">
        <div className="ui-container learning-hero__grid">
          <div className="learning-hero__copy">
            <p className="learning-hero__eyebrow learning-support">Build. Learn. Innovate.</p>
            <h1 id="home-title">Build industry‑relevant <span>AI, ML &amp; IoT projects</span></h1>
            <p className="marketing-lead learning-support" style={{ "--learning-delay": "75ms" }}>Turn your ideas into real-world technology projects with practical guidance in Artificial Intelligence, Machine Learning, Generative AI, LLMs, RAG, LangChain and IoT.</p>
            <div className="marketing-actions">
              <Link to="/projects" className="ui-button learning-support" style={{ "--learning-delay": "150ms" }}>Explore projects <ArrowRight size={18} aria-hidden="true" /></Link>
              <div className="learning-support" style={{ "--learning-delay": "225ms" }}><EnquiryLink outline /></div>
            </div>
          </div>
          <HeroWorkbench />
          <HeroTechnologyLinks />
        </div>
      </section>
      <div className="learning-promises"><ul className="ui-container">
        {["Custom project development", "Practical technical guidance", "Modern technology stacks", "Documentation support"].map((item) => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}
      </ul></div>

      <HomeLearning />
      <section className="ui-section" id="technology-domains">
        <div className="ui-container">
          <SectionHeading title="Explore projects across emerging technologies" description="Choose a domain, compare practical ideas and see the tools you’ll need to get started." />
          <TopicLinks ids={topics.slice(0, 7).map((topic) => topic.id)} />
        </div>
      </section>
      <section className="ui-section marketing-tinted" id="featured-projects">
        <div className="ui-container">
          <SectionHeading title="Build projects that go beyond the classroom" description="See examples from the repository and clearly labelled ideas you can use to plan your own prototype." />
          <div className="marketing-grid">{featuredProjects.map((project, index) => <ProjectTile key={project.slug} project={project} reveal={index % 3} />)}</div>
          <Link to="/projects" className="marketing-text-link marketing-more">Browse the full catalogue <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="ui-section">
        <div className="ui-container">
          <SectionHeading title="More than a project. A practical learning experience." description="Learn how to choose the right tools, explain your decisions and demonstrate what you built." />
          <div className="marketing-grid">
            {learningServices.map(([title, description], index) => {
              const Icon = serviceIcons[index];
              return <Surface key={title} className="marketing-topic"><Icon size={21} className="marketing-icon" aria-hidden="true" /><h3>{title}</h3><p>{description}</p></Surface>;
            })}
          </div>
          <Link to="/project-mentorship" className="marketing-text-link marketing-more">Explore project mentorship <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="ui-section marketing-navy">
        <div className="ui-container marketing-split">
          <div>
            <SectionHeading title="From project idea to practical implementation" description="Work through five steps, from defining the problem to explaining the final prototype." />
            <Link to="/how-it-works" className="ui-button ui-button--secondary">See how it works <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <ProcessSteps />
        </div>
      </section>
      <section className="ui-section">
        <div className="ui-container">
          <SectionHeading title="Designed for students across technology disciplines" description="Find a starting point for your course, your available resources and the kind of problem you want to solve." />
          <div className="marketing-grid">{studentPaths.map(([title, to, description]) => <Link to={to} key={title} className="ui-card ui-card--interactive marketing-topic"><h3>{title}</h3><p>{description}</p><span className="marketing-text-link">Find ideas <ArrowRight size={16} aria-hidden="true" /></span></Link>)}</div>
          <div className="marketing-callout"><div><h2>Have a project idea of your own?</h2><p>Share a problem statement or an area you want to explore. Discuss the scope, tools and development plan.</p></div><EnquiryLink>Discuss a custom project</EnquiryLink></div>
        </div>
      </section>
      <section className="ui-section marketing-tinted">
        <div className="ui-container">
          <SectionHeading title="Learn the technologies behind modern projects" description="Read an implementation guide, compare tools or decide how to scope your final-year project." />
          <GuideLinks guides={guides.slice(0, 3)} />
          <Link to="/blog" className="marketing-text-link marketing-more">Browse all learning guides <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="ui-section">
        <div className="ui-container marketing-split">
          <SectionHeading title="Frequently asked questions" description="Get clear answers about project topics, documentation and how to enquire." />
          <Faq questions={homeFaq} />
        </div>
      </section>
      <Closing />
    </MarketingPage>
  );
}
