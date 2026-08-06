import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Code2, 
  Layout, 
  Database, 
  Server,
  Terminal,
  Cpu,
  BookOpen,
  ChevronRight,
  PlayCircle,
  Briefcase,
  Users2,
  GraduationCap,
  Clock,
  Sparkles,
  Award,
  Building2
} from "lucide-react";

export default function Homepage() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeStep, setActiveStep] = useState(0);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const timelineSteps = [
    { title: "Discovery", desc: "We discuss your academic requirements, tech stack, and university guidelines." },
    { title: "Architecture", desc: "Our team designs the database schema and system architecture." },
    { title: "Development", desc: "We build the project using industry-standard coding practices." },
    { title: "Documentation", desc: "IEEE format papers, system design documents, and UML diagrams are prepared." },
    { title: "Code Walkthrough", desc: "1-on-1 session to explain the codebase so you understand every line." },
    { title: "Final Delivery", desc: "Project deployment and preparation for your final viva." }
  ];

  const faqs = [
    { q: "Will I understand the code during my viva?", a: "Absolutely. We don't just hand over the code. We conduct mandatory 1-on-1 walkthrough sessions where our developers explain the architecture, logic, and potential viva questions." },
    { q: "Do you provide standard IEEE documentation?", a: "Yes, every project includes comprehensive documentation adhering to standard university formats, including SRS, architecture diagrams, and testing reports." },
    { q: "Can I choose my own tech stack?", a: "Yes. Whether you need a MERN stack web app, a Python-based ML model, or a Java SpringBoot backend, we tailor the development to your requirements." },
    { q: "How long does a typical project take?", a: "Depending on the complexity, mini-projects take 1-2 weeks, while major final-year projects typically require 3-6 weeks to ensure quality and thorough documentation." }
  ];

  const projects = [
    { title: "AI-Powered Threat Detection", tags: ["Python", "TensorFlow", "Cybersecurity"], diff: "Advanced", time: "4 Weeks" },
    { title: "Real-time Supply Chain Tracker", tags: ["React", "Node.js", "MongoDB"], diff: "Intermediate", time: "3 Weeks" },
    { title: "Smart Healthcare Management", tags: ["Java", "Spring Boot", "MySQL"], diff: "Advanced", time: "5 Weeks" },
    { title: "Automated Portfolio Generator", tags: ["Next.js", "TailwindCSS"], diff: "Beginner", time: "2 Weeks" }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <NavBar />

      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-slate-100">
        {/* Subtle Background Texture */}
        <div className="absolute inset-0 z-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        
        {/* Soft Radial Glow */}
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[70%] rounded-full bg-blue-50/50 blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
            
            {/* Left Column: Copy */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-50 border border-slate-200 text-slate-600 text-xs font-semibold mb-8 tracking-wide">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                Enrollment Open for 2026 Batch
              </div>

              <h1 className="text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.1]">
                Ship your academic project with <span className="text-blue-600">total clarity.</span>
              </h1>
              
              <p className="mt-6 text-lg lg:text-xl text-slate-600 leading-relaxed font-normal max-w-xl">
                We engineer production-grade academic projects, provide comprehensive IEEE documentation, and mentor you through the codebase so you can ace your viva with confidence.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://wa.me/919482384644" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex justify-center items-center gap-2 bg-slate-900 text-white px-6 py-3.5 rounded-lg font-medium hover:bg-slate-800 transition-colors"
                >
                  Start your project
                  <ArrowRight size={18} />
                </a>
                <Link 
                  to="/by-domain"
                  className="inline-flex justify-center items-center gap-2 bg-white text-slate-900 border border-slate-200 px-6 py-3.5 rounded-lg font-medium hover:bg-slate-50 transition-colors shadow-sm"
                >
                  Explore domains
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={18} className="text-slate-400" />
                  <span>Plagiarism-free code</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-slate-400" />
                  <span>Viva preparation included</span>
                </div>
              </div>
            </div>

            {/* Right Column: Browser Mockup */}
            <div className="relative w-full aspect-[4/3] lg:aspect-square flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-100 to-blue-50 rounded-2xl transform rotate-3 scale-105 -z-10 border border-slate-200/50"></div>
              
              {/* Browser Window UI */}
              <div className="relative w-full h-[85%] bg-white rounded-xl border border-slate-200 shadow-2xl shadow-slate-200/50 overflow-hidden flex flex-col">
                {/* Browser Header */}
                <div className="h-10 bg-slate-50 border-b border-slate-200 flex items-center px-4 gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                  </div>
                  <div className="mx-auto bg-white border border-slate-200 rounded text-[10px] text-slate-400 px-32 py-1 font-mono hidden sm:block">
                    shikshasource.com/workspace
                  </div>
                </div>
                {/* Browser Content - IDE Mockup */}
                <div className="flex-1 flex overflow-hidden">
                  <div className="w-12 sm:w-16 border-r border-slate-100 bg-slate-50 flex flex-col items-center py-4 gap-4 shrink-0">
                    <div className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center text-blue-600"><Terminal size={16}/></div>
                    <div className="w-8 h-8 rounded hover:bg-slate-200 flex items-center justify-center text-slate-400"><Layout size={16}/></div>
                    <div className="w-8 h-8 rounded hover:bg-slate-200 flex items-center justify-center text-slate-400"><Database size={16}/></div>
                  </div>
                  <div className="flex-1 bg-[#0d1117] p-4 sm:p-6 font-mono text-[10px] sm:text-xs leading-loose overflow-hidden whitespace-nowrap">
                    <div className="text-slate-500 mb-4">// System Architecture Overview</div>
                    <div className="text-pink-400">import <span className="text-slate-300">{"{ NextRequest, NextResponse }"}</span> from <span className="text-green-300">'next/server'</span>;</div>
                    <div className="text-pink-400 mt-2">export async function <span className="text-blue-300">POST</span><span className="text-slate-300">(req: NextRequest) {"{"}</span></div>
                    <div className="pl-4 text-slate-300">const data = <span className="text-pink-400">await</span> req.<span className="text-blue-300">json</span>();</div>
                    <div className="pl-4 text-slate-300 mt-2">const model = <span className="text-pink-400">new</span> <span className="text-amber-300">MachineLearningService</span>();</div>
                    <div className="pl-4 text-slate-300">const result = <span className="text-pink-400">await</span> model.<span className="text-blue-300">predict</span>(data);</div>
                    <div className="pl-4 text-slate-300 mt-2"><span className="text-pink-400">return</span> NextResponse.<span className="text-blue-300">json</span>(result);</div>
                    <div className="text-slate-300">{"}"}</div>
                  </div>
                </div>
              </div>
              
              {/* Floating Element - Student Metric */}
              <div className="absolute -bottom-6 -left-2 sm:-left-6 bg-white border border-slate-200 p-4 rounded-xl shadow-xl shadow-slate-200/50 flex items-center gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 shrink-0">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs text-slate-500 font-medium">Project Status</div>
                  <div className="text-sm sm:text-base font-semibold text-slate-900">Deployed & Ready</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. TRUSTED BY / SOCIAL PROOF */}
      <section className="py-12 border-b border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-sm font-semibold text-slate-400 uppercase tracking-wider shrink-0">
              Trusted by students from
            </div>
            <div className="flex flex-wrap justify-center gap-6 md:gap-16 opacity-50 grayscale">
               <div className="font-serif font-bold text-lg md:text-xl flex items-center gap-2"><Building2 size={20}/> JSS College</div>
               <div className="font-serif font-bold text-lg md:text-xl flex items-center gap-2"><Building2 size={20}/> RVCE</div>
               <div className="font-serif font-bold text-lg md:text-xl flex items-center gap-2"><Building2 size={20}/> BMSCE</div>
               <div className="font-serif font-bold text-lg md:text-xl flex items-center gap-2"><Building2 size={20}/> PES University</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STUDENT SUCCESS SPOTLIGHT (Editorial Testimonial) */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12 lg:p-16 grid lg:grid-cols-5 gap-12 items-center">
            
            <div className="lg:col-span-2">
              <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden border border-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=800&auto=format&fit=crop" 
                  alt="Bharath Kumar K" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-6 text-white">
                  <div className="font-semibold text-lg">Bharath Kumar K.</div>
                  <div className="text-sm text-white/80">Final Year MCA Student</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-8">
              <div className="flex gap-1 text-blue-600">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              
              <blockquote className="text-2xl md:text-3xl font-medium text-slate-900 leading-tight">
                "I was completely overwhelmed by my final year project requirements. Shiksha Source didn't just build it for me; their 1-on-1 code walkthroughs meant I actually understood the architecture. I walked into my viva with complete confidence and secured an A+ grade."
              </blockquote>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-100">
                <div>
                  <div className="text-sm text-slate-500 mb-1">Timeline</div>
                  <div className="font-semibold text-slate-900">3 Weeks</div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Outcome</div>
                  <div className="font-semibold text-slate-900">A+ Grade</div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Tech Stack</div>
                  <div className="font-semibold text-slate-900">MERN + Python</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. SERVICES / VALUE PROP (Alternating Layout) */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="max-w-3xl mb-24">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-6">
              Engineering standards applied to academic projects.
            </h2>
            <p className="text-lg text-slate-600">
              We bridge the gap between academic requirements and industry standards. Every project is crafted with clean architecture, proper documentation, and deep mentorship.
            </p>
          </div>

          <div className="space-y-32">
            
            {/* Feature 1: Image Right */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 space-y-6">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                  <Code2 size={24} />
                </div>
                <h3 className="text-2xl font-semibold text-slate-900">Production-Grade Development</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  We don't write scripts; we build systems. Your project will feature a scalable backend, a responsive frontend, and clean, modular code that you can actually be proud to showcase on your GitHub.
                </p>
                <ul className="space-y-3 pt-4">
                  <li className="flex items-center gap-3 text-slate-700 font-medium"><CheckCircle2 size={18} className="text-blue-600"/> Modern tech stacks (React, Node, Python)</li>
                  <li className="flex items-center gap-3 text-slate-700 font-medium"><CheckCircle2 size={18} className="text-blue-600"/> RESTful APIs & Database Optimization</li>
                  <li className="flex items-center gap-3 text-slate-700 font-medium"><CheckCircle2 size={18} className="text-blue-600"/> Secure authentication workflows</li>
                </ul>
              </div>
              <div className="order-1 lg:order-2 bg-slate-50 rounded-2xl border border-slate-200 aspect-[4/3] flex items-center justify-center overflow-hidden">
                <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800" alt="Code editor" className="w-full h-full object-cover opacity-90 mix-blend-multiply" />
              </div>
            </div>

            {/* Feature 2: Image Left */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="bg-slate-50 rounded-2xl border border-slate-200 aspect-[4/3] flex items-center justify-center overflow-hidden">
                <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800" alt="Documentation" className="w-full h-full object-cover opacity-90 mix-blend-multiply" />
              </div>
              <div className="space-y-6">
                <div className="w-12 h-12 bg-slate-100 text-slate-900 rounded-lg flex items-center justify-center">
                  <BookOpen size={24} />
                </div>
                <h3 className="text-2xl font-semibold text-slate-900">Comprehensive IEEE Documentation</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  A great project needs a great paper. We prepare meticulous documentation that adheres strictly to university and IEEE standards, ensuring you lose zero marks on formatting or content.
                </p>
                <ul className="space-y-3 pt-4">
                  <li className="flex items-center gap-3 text-slate-700 font-medium"><CheckCircle2 size={18} className="text-slate-900"/> System Requirement Specifications (SRS)</li>
                  <li className="flex items-center gap-3 text-slate-700 font-medium"><CheckCircle2 size={18} className="text-slate-900"/> Architecture & UML Diagrams</li>
                  <li className="flex items-center gap-3 text-slate-700 font-medium"><CheckCircle2 size={18} className="text-slate-900"/> Plagiarism-free Research Papers</li>
                </ul>
              </div>
            </div>

            {/* Feature 3: Image Right */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 space-y-6">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
                  <Users2 size={24} />
                </div>
                <h3 className="text-2xl font-semibold text-slate-900">1-on-1 Viva Preparation</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  Submitting is only half the battle. We conduct dedicated walkthrough sessions where our developers break down the logic, data flow, and architecture so you can confidently answer any question your external examiner throws at you.
                </p>
                <ul className="space-y-3 pt-4">
                  <li className="flex items-center gap-3 text-slate-700 font-medium"><CheckCircle2 size={18} className="text-emerald-600"/> Line-by-line code explanation</li>
                  <li className="flex items-center gap-3 text-slate-700 font-medium"><CheckCircle2 size={18} className="text-emerald-600"/> Mock viva questions & answers</li>
                  <li className="flex items-center gap-3 text-slate-700 font-medium"><CheckCircle2 size={18} className="text-emerald-600"/> Architecture deep-dive</li>
                </ul>
              </div>
              <div className="order-1 lg:order-2 bg-slate-50 rounded-2xl border border-slate-200 aspect-[4/3] flex items-center justify-center overflow-hidden">
                <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800" alt="Mentorship" className="w-full h-full object-cover opacity-90 mix-blend-multiply" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. BENTO GRID (Project Categories) */}
      <section className="py-32 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-4">
                Explore our domains.
              </h2>
              <p className="text-lg text-slate-600">
                Choose from cutting-edge technological domains that align with current industry trends and academic requirements.
              </p>
            </div>
            <Link to="/by-domain" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors">
              View all domains <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Bento 1: Large */}
            <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-8 flex flex-col justify-between group hover:border-slate-300 transition-colors cursor-pointer">
              <div className="flex justify-between items-start mb-12">
                <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Cpu size={24} />
                </div>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">High Demand</span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-slate-900 mb-2">Artificial Intelligence & ML</h3>
                <p className="text-slate-500 mb-6">Deep Learning, Computer Vision, NLP, and Predictive Analytics models built with Python and TensorFlow.</p>
                <div className="flex gap-2">
                  <span className="px-2.5 py-1 rounded border border-slate-200 text-xs text-slate-600 font-medium">Python</span>
                  <span className="px-2.5 py-1 rounded border border-slate-200 text-xs text-slate-600 font-medium">TensorFlow</span>
                  <span className="px-2.5 py-1 rounded border border-slate-200 text-xs text-slate-600 font-medium">PyTorch</span>
                </div>
              </div>
            </div>

            {/* Bento 2: Tall */}
            <div className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col justify-between group hover:border-slate-300 transition-colors cursor-pointer">
              <div className="w-12 h-12 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-12">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Cybersecurity</h3>
                <p className="text-slate-500 mb-6 text-sm">Threat detection systems, encryption algorithms, and network security projects.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded border border-slate-200 text-xs text-slate-600 font-medium">Cryptography</span>
                  <span className="px-2.5 py-1 rounded border border-slate-200 text-xs text-slate-600 font-medium">Python</span>
                </div>
              </div>
            </div>

            {/* Bento 3: Square */}
            <div className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col justify-between group hover:border-slate-300 transition-colors cursor-pointer">
              <div className="w-12 h-12 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center mb-8">
                <Layout size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Full Stack Web</h3>
                <p className="text-slate-500 mb-6 text-sm">Scalable MERN stack applications with real-time features.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded border border-slate-200 text-xs text-slate-600 font-medium">React</span>
                  <span className="px-2.5 py-1 rounded border border-slate-200 text-xs text-slate-600 font-medium">Node.js</span>
                </div>
              </div>
            </div>

            {/* Bento 4: Wide */}
            <div className="md:col-span-2 bg-slate-900 text-white rounded-2xl p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center group cursor-pointer relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-20 -z-10"></div>
              <div>
                <h3 className="text-2xl font-semibold mb-2">Not seeing your tech stack?</h3>
                <p className="text-slate-400">We build custom projects tailored to your university guidelines.</p>
              </div>
              <Link to="/custom-project" className="mt-6 sm:mt-0 px-6 py-3 bg-white text-slate-900 rounded-lg font-medium hover:bg-slate-50 transition-colors shrink-0">
                Request Custom Project
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS (Timeline) */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="mb-20 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-4">
              A transparent, predictable process.
            </h2>
            <p className="text-lg text-slate-600">
              No guesswork. From the first call to your final viva, follow a structured timeline designed for academic success.
            </p>
          </div>

          <div className="hidden lg:block relative">
            {/* Horizontal Line */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-200 -translate-y-1/2"></div>
            
            <div className="grid grid-cols-6 gap-4 relative z-10">
              {timelineSteps.map((step, idx) => (
                <div 
                  key={idx}
                  className="flex flex-col items-center text-center cursor-pointer group"
                  onMouseEnter={() => setActiveStep(idx)}
                >
                  <div className={`w-4 h-4 rounded-full border-2 mb-6 transition-colors duration-300 ${activeStep >= idx ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-300 group-hover:border-blue-400'}`}></div>
                  <h4 className={`font-semibold mb-2 transition-colors duration-300 ${activeStep === idx ? 'text-blue-600' : 'text-slate-900'}`}>{step.title}</h4>
                  <p className="text-xs text-slate-500 px-2 opacity-80">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="lg:hidden space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
            {timelineSteps.map((step, idx) => (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <span className="text-sm font-semibold">{idx + 1}</span>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                  <h4 className="font-semibold text-slate-900 mb-1">{step.title}</h4>
                  <p className="text-sm text-slate-500">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. PORTFOLIO TEASER */}
      <section className="py-32 bg-slate-50 border-y border-slate-100">
         <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-4">
                Recent deliverables.
              </h2>
              <p className="text-lg text-slate-600">
                A glimpse into the quality of architecture and interfaces we deliver to our students.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.slice(0,2).map((project, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden group hover:border-slate-300 transition-colors cursor-pointer">
                <div className="aspect-[16/9] bg-slate-100 relative overflow-hidden">
                  <img 
                    src={idx === 0 ? "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800" : "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"} 
                    alt={project.title}
                    className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-xs font-semibold px-2.5 py-1 rounded shadow-sm">{project.diff}</span>
                    <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-xs font-semibold px-2.5 py-1 rounded shadow-sm">{project.time}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium text-slate-500 bg-slate-50 border border-slate-200 px-2 py-1 rounded">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/project-gallery" className="inline-flex items-center gap-2 text-slate-900 font-medium hover:text-blue-600 transition-colors">
              View full project gallery <ArrowRight size={16} />
            </Link>
          </div>

         </div>
      </section>

      {/* 8. TESTIMONIALS (Grid) */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="text-center mb-20 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-4">
              Trusted by hundreds of students.
            </h2>
            <p className="text-lg text-slate-600">
              We measure our success by your grades and your confidence during the final evaluation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 flex flex-col justify-between hover:shadow-lg hover:shadow-slate-100 transition-all">
              <div>
                <div className="flex gap-1 text-slate-900 mb-6">
                  {[1,2,3,4,5].map(i => <svg key={i} className="w-4 h-4 fill-current text-blue-600" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                </div>
                <p className="text-slate-700 leading-relaxed font-medium mb-8">
                  "High-quality academic projects with clear explanations. The documentation was flawless and I didn't have to change a single thing before submitting."
                </p>
              </div>
              <div className="flex items-center gap-4">
                <img src="https://i.pravatar.cc/100?img=5" alt="Santosh" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-slate-900 text-sm">Santosh</div>
                  <div className="text-slate-500 text-xs">Final Year MCA Student</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 flex flex-col justify-between hover:shadow-lg hover:shadow-slate-100 transition-all">
              <div>
                <div className="flex gap-1 text-slate-900 mb-6">
                  {[1,2,3,4,5].map(i => <svg key={i} className="w-4 h-4 fill-current text-blue-600" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                </div>
                <p className="text-slate-700 leading-relaxed font-medium mb-8">
                  "The project was completed on time with incredible code quality. The viva presentation guidance was the highlight for me."
                </p>
              </div>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1623184663110-89ba5b565eb6?q=80&w=200&auto=format&fit=crop" alt="Pavan Kalyan" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-slate-900 text-sm">Pavan Kalyan</div>
                  <div className="text-slate-500 text-xs">Top Project Award Winner</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 flex flex-col justify-between hover:shadow-lg hover:shadow-slate-100 transition-all">
              <div>
                <div className="flex gap-1 text-slate-900 mb-6">
                  {[1,2,3,4,5].map(i => <svg key={i} className="w-4 h-4 fill-current text-blue-600" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                </div>
                <p className="text-slate-700 leading-relaxed font-medium mb-8">
                  "They provide satisfying results. The students I mentored who used Shiksha Source were incredibly well-prepared."
                </p>
              </div>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1735331467260-0153c5fbd31d?q=80&w=200&auto=format&fit=crop" alt="Shwetha Mam" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-slate-900 text-sm flex items-center gap-1">Shwetha Mam <ShieldCheck size={14} className="text-emerald-500" /></div>
                  <div className="text-slate-500 text-xs">JSS College Professor</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="py-32 bg-slate-50 border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-12 text-center">
            Frequently asked questions.
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-200 hover:border-slate-300 shadow-sm">
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                >
                  <span className="font-semibold text-slate-900">{faq.q}</span>
                  <ChevronRight size={18} className={`text-slate-400 transition-transform duration-200 ${activeFaq === idx ? 'rotate-90' : ''}`} />
                </button>
                <div className={`px-6 text-slate-600 leading-relaxed transition-all duration-300 ease-in-out ${activeFaq === idx ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        {/* Clean radial gradients instead of noise */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500 rounded-full blur-[120px] opacity-20 -z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500 rounded-full blur-[100px] opacity-20 -z-10 pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
            Ready to secure your grades?
          </h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-light">
            Join hundreds of students who have successfully submitted high-quality projects and aced their vivas with our guidance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://wa.me/919482384644" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-white text-slate-900 px-8 py-4 rounded-lg font-medium hover:bg-slate-50 transition-colors shadow-lg"
            >
              Start your project
              <ArrowRight size={18} />
            </a>
            <Link 
              to="/aboutus"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-slate-800 text-white border border-slate-700 px-8 py-4 rounded-lg font-medium hover:bg-slate-700 transition-colors"
            >
              Learn more about us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
