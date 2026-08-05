import React from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { FileText, Download, CheckCircle, Sparkles } from "lucide-react";

export default function AtsResume() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-200 selection:text-blue-900 flex flex-col">
      <NavBar />

      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-slate-900 overflow-hidden flex-grow">
        <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-600 blur-[150px] opacity-20 mix-blend-screen"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-teal-600 blur-[120px] opacity-20 mix-blend-screen"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-semibold text-sm mb-6 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
            <FileText className="w-4 h-4" />
            Resume Builder (Coming Soon)
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Build an <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">ATS-Friendly</span> Resume
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Beat the bots. We're building a tool that guarantees your resume passes the Applicant Tracking Systems used by top tech companies.
          </p>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 text-left max-w-2xl mx-auto">
             <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2"><Sparkles className="text-emerald-400"/> What to expect:</h3>
             <ul className="space-y-4 text-slate-200">
               <li className="flex items-start gap-3"><CheckCircle className="text-emerald-400 mt-1 shrink-0" size={18}/> Harvard-style templates proven to pass ATS algorithms.</li>
               <li className="flex items-start gap-3"><CheckCircle className="text-emerald-400 mt-1 shrink-0" size={18}/> Keyword optimization based on your target job description.</li>
               <li className="flex items-start gap-3"><CheckCircle className="text-emerald-400 mt-1 shrink-0" size={18}/> Auto-formatting for clean, machine-readable PDF exports.</li>
             </ul>

             <button className="mt-8 w-full bg-emerald-500 text-white font-bold py-3 rounded-xl hover:bg-emerald-600 transition shadow-lg shadow-emerald-500/30 flex justify-center items-center gap-2 opacity-50 cursor-not-allowed">
               <Download size={18} /> Download Sample Template
             </button>
             <p className="text-center text-slate-400 text-sm mt-3">We are launching this feature very soon.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
