import React from "react";
import {
  GraduationCap,
  Users,
  Target,
  CheckCircle,
  Award
} from "lucide-react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-200 selection:text-blue-900 flex flex-col">
      <NavBar />

      {/* PREMIUM HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-slate-900 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-600 blur-[150px] opacity-30 mix-blend-screen"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600 blur-[120px] opacity-30 mix-blend-screen"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 font-semibold text-sm mb-6 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
            <Users className="w-4 h-4" />
            Who We Are
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            We Help Students <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
              Actually Understand
            </span>{" "}
            Their Projects
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Not just submission — we focus on clarity, confidence, and real understanding so you can present, explain, and succeed without stress.
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          
          <div className="animate-slideUp">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              Built For Students Who Feel Stuck
            </h2>

            <p className="text-slate-600 text-lg leading-relaxed mb-4">
              Most students struggle with where to start, how to build, and how to explain. That’s where we step in.
            </p>

            <p className="text-slate-600 text-lg leading-relaxed">
              We simplify the entire journey — from idea to submission — with structured guidance, clean architecture, and clear explanations.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 p-10 relative overflow-hidden animate-slideUp">
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-2xl -mr-10 -mt-10"></div>
            
            <ul className="space-y-6 text-slate-700 relative z-10 font-medium">
              {[
                "Final Year & Mini Projects (All Degrees)",
                "Industry-level architecture & clean coding",
                "Complete documentation + IEEE support",
                "Transparent pricing. No hidden confusion",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="bg-blue-100 p-1 rounded-full shrink-0 mt-0.5">
                    <CheckCircle className="text-blue-600 w-5 h-5" />
                  </div>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-white py-24 border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 text-blue-600 mb-6">
            <Award className="w-8 h-8" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-16">
            What Makes Us Different
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-slate-50 p-10 rounded-3xl border border-slate-100 hover:shadow-xl hover:border-blue-100 hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                <Target className="text-blue-600 w-7 h-7" />
              </div>
              <h3 className="font-bold text-xl text-slate-900 mb-3">Clarity First</h3>
              <p className="text-slate-500 leading-relaxed">
                You don’t just get a project — you understand every part of it.
              </p>
            </div>

            <div className="group bg-slate-50 p-10 rounded-3xl border border-slate-100 hover:shadow-xl hover:border-blue-100 hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="text-blue-600 w-7 h-7" />
              </div>
              <h3 className="font-bold text-xl text-slate-900 mb-3">
                Academic + Industry Balance
              </h3>
              <p className="text-slate-500 leading-relaxed">
                Built to meet university standards and real-world expectations.
              </p>
            </div>

            <div className="group bg-slate-50 p-10 rounded-3xl border border-slate-100 hover:shadow-xl hover:border-blue-100 hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                <Users className="text-blue-600 w-7 h-7" />
              </div>
              <h3 className="font-bold text-xl text-slate-900 mb-3">
                Continuous Support
              </h3>
              <p className="text-slate-500 leading-relaxed">
                From topic selection to viva — we stay with you throughout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6 text-center">
          
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-14">
            Why Students Trust Us
          </h2>

          <div className="grid sm:grid-cols-2 gap-6 text-left">
            {[
              {
                title: "Structured Process",
                desc: "Clear roadmap from start to final submission.",
              },
              {
                title: "Explanation-Based Learning",
                desc: "You understand what you build — no blind copying.",
              },
              {
                title: "Reliable Delivery",
                desc: "Timely execution with proper testing and documentation.",
              },
              {
                title: "Long-Term Value",
                desc: "Skills that help in interviews, not just academics.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 border border-slate-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:border-blue-100 transition-all duration-300"
              >
                <h4 className="font-bold text-lg text-slate-900 mb-2">{item.title}</h4>
                <p className="text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-white py-24 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Meet The Team Behind Your Success
          </h2>

          <p className="text-slate-500 text-lg max-w-2xl mx-auto mb-16">
            Experts who don’t just build projects — they guide you to understand them.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Vinay Kumar",
                role: "Sr. Full Stack Developer",
                img: "/Images/team1.jpg",
              },
              {
                name: "Nachiketa",
                role: "Full Stack Developer",
                img: "/Images/team2.jpg",
              },
              {
                name: "Kishore MB",
                role: "AI/ML Mentor",
                img: "/Images/team3.jpg",
              },
              {
                name: "Dilip",
                role: "UX/UI Designer",
                img: "/Images/team4.jpg",
              },
              {
                name: "Diksha Kumari",
                role: "Software Engineer",
                img: "/Images/team5.jpg",
              },
            ].map((member, i) => (
              <div
                key={i}
                className="group bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-28 h-28 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-md">
                  <img
                    src={member.img}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    alt={member.name}
                    onError={(e) => { e.target.src = "https://ui-avatars.com/api/?name=" + encodeURIComponent(member.name) + "&background=random"; }}
                  />
                </div>
                <h3 className="font-bold text-xl text-slate-900">{member.name}</h3>
                <p className="text-blue-600 font-semibold text-sm mb-4">
                  {member.role}
                </p>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Helping students build, understand, and confidently present projects.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-blue-500 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-72 h-72 bg-indigo-500 rounded-full blur-3xl opacity-50"></div>

        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Ready To Complete Your Project Without Stress?
          </h2>

          <p className="mb-10 text-blue-100 text-lg md:text-xl font-medium">
            Get clarity, guidance, and a structured plan — before you even start.
          </p>

          <a
            href="https://wa.me/9194823084644"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 active:scale-95"
          >
            Get Your Project Plan →
          </a>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default AboutUs;