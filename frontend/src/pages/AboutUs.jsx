import React, { useEffect } from "react";
import {
  GraduationCap,
  Users,
  Target,
  CheckCircle,
  Award,
  ArrowRight
} from "lucide-react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const AboutUs = () => {

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900 flex flex-col">
      <NavBar />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 bg-white border-b border-slate-200 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold mb-6 tracking-wide">
            <Users size={14} />
            Our Mission
          </div>
          
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-slate-900 mb-8 max-w-4xl mx-auto">
            We help students <span className="text-slate-400">actually understand</span> their final year projects.
          </h1>
          
          <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Not just a submission — we focus on clarity, industry-grade architecture, and real technical understanding so you can present and succeed without the stress.
          </p>
        </div>
      </section>

      {/* EDITORIAL: WHO WE ARE */}
      <section className="py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-6 tracking-tight">
                Built for students who feel stuck in the academic gap.
              </h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  Most computer science students struggle not because they lack capability, but because the gap between academic theory and building a full-stack, production-ready application is massive.
                </p>
                <p>
                  That's where Shiksha Source steps in. We bridge this gap by providing high-quality codebases along with the necessary mentorship to understand every line of code.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-8 md:p-10 shadow-sm relative">
              <h3 className="text-xl font-semibold text-slate-900 mb-6 border-b border-slate-100 pb-4">Our Deliverables</h3>
              <ul className="space-y-5 text-slate-700 font-medium">
                {[
                  "Final Year & Mini Projects (All Degrees)",
                  "Industry-level architecture & clean coding",
                  "Complete documentation + IEEE support",
                  "Transparent pricing. No hidden confusion",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="bg-blue-50 text-blue-600 p-1.5 rounded shrink-0 mt-0.5 border border-blue-100">
                      <CheckCircle size={16} strokeWidth={2.5} />
                    </div>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-16 md:mb-24 md:flex md:items-end md:justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight mb-4">
                What makes us different.
              </h2>
              <p className="text-lg text-slate-600">
                We approach academic projects like real software engineering tasks.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 md:p-10 rounded-2xl border border-slate-200">
              <div className="w-12 h-12 bg-white rounded-xl border border-slate-200 flex items-center justify-center mb-6 shadow-sm">
                <Target className="text-slate-900 w-6 h-6" />
              </div>
              <h3 className="font-semibold text-xl text-slate-900 mb-3">Clarity First</h3>
              <p className="text-slate-600 leading-relaxed">
                You don’t just get a zipped project file. You get architectural breakdowns so you understand the "why" and "how" behind every component.
              </p>
            </div>

            <div className="bg-slate-50 p-8 md:p-10 rounded-2xl border border-slate-200">
              <div className="w-12 h-12 bg-white rounded-xl border border-slate-200 flex items-center justify-center mb-6 shadow-sm">
                <GraduationCap className="text-slate-900 w-6 h-6" />
              </div>
              <h3 className="font-semibold text-xl text-slate-900 mb-3">Academic Balance</h3>
              <p className="text-slate-600 leading-relaxed">
                Our codebases are built to meet strict university evaluation standards while utilizing modern, real-world tech stacks (MERN, Python, AWS).
              </p>
            </div>

            <div className="bg-slate-50 p-8 md:p-10 rounded-2xl border border-slate-200">
              <div className="w-12 h-12 bg-white rounded-xl border border-slate-200 flex items-center justify-center mb-6 shadow-sm">
                <Users className="text-slate-900 w-6 h-6" />
              </div>
              <h3 className="font-semibold text-xl text-slate-900 mb-3">Continuous Support</h3>
              <p className="text-slate-600 leading-relaxed">
                From topic selection all the way to your final viva presentation, our technical team stays with you throughout the journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight mb-4">
              Meet the engineering team.
            </h2>
            <p className="text-lg text-slate-600">
              The experts who don’t just build your projects — they guide you to understand them.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {[
              { name: "Vinay Kumar", role: "Sr. Full Stack Dev", img: "/Images/team1.jpg" },
              { name: "Nachiketa", role: "Full Stack Dev", img: "/Images/team2.jpg" },
              { name: "Kishore MB", role: "AI/ML Mentor", img: "/Images/team3.jpg" },
              { name: "Dilip", role: "UX/UI Designer", img: "/Images/team4.jpg" },
              { name: "Diksha Kumari", role: "Software Engineer", img: "/Images/team5.jpg" },
            ].map((member, i) => (
              <div key={i} className="flex flex-col items-center group">
                <div className="w-24 h-24 mb-5 rounded-full overflow-hidden border border-slate-200 bg-white shadow-sm">
                  <img
                    src={member.img}
                    className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                    alt={member.name}
                    onError={(e) => { e.target.src = "https://ui-avatars.com/api/?name=" + encodeURIComponent(member.name) + "&background=F8FAFC&color=0F172A"; }}
                  />
                </div>
                <h3 className="font-semibold text-slate-900 text-center">{member.name}</h3>
                <p className="text-slate-500 text-sm text-center mt-1">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 py-24 text-center border-t border-slate-800">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-6">
            Ready to secure your grades?
          </h2>
          <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Get absolute clarity, technical guidance, and a structured delivery plan before you even write your first line of code.
          </p>
          
          <a
            href="https://wa.me/919482384644"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-slate-900 px-6 py-3.5 rounded-lg font-medium hover:bg-slate-100 transition-colors"
          >
            Discuss Your Project <ArrowRight size={18} />
          </a>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default AboutUs;