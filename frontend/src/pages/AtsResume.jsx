import React, { useEffect } from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { FileText, Download, CheckCircle, Sparkles, AlertCircle } from "lucide-react";

export default function AtsResume() {

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900 flex flex-col">
      <NavBar />

      <main className="flex-grow pt-32 pb-24 lg:pt-40 lg:pb-32 bg-white relative">
        {/* Subtle grid background */}
        <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold mb-6 tracking-wide">
            <FileText size={14} />
            The Industry Standard
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 mb-6 leading-tight">
            Build a resume that <br className="hidden md:block" />
            <span className="text-slate-400">actually passes the ATS.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto mb-16">
            Beat the bots. We recommend the industry-standard "Jake's Resume" template. It is minimal, clean, and guarantees your resume passes the Applicant Tracking Systems used by top tech companies.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 md:p-12 text-left shadow-sm">
            
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-200">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                <Sparkles size={20} />
              </div>
              <h3 className="text-2xl font-semibold text-slate-900 tracking-tight">Why this template?</h3>
            </div>
             
            <ul className="space-y-6 text-slate-700 mb-10">
              <li className="flex items-start gap-4">
                <CheckCircle className="text-emerald-500 mt-1 shrink-0" size={20} />
                <div>
                  <strong className="block text-slate-900 mb-1 font-semibold">Proven Success</strong>
                  <span className="text-slate-600 leading-relaxed">Used by thousands of engineering students to land roles at MAANG companies and top startups.</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="text-emerald-500 mt-1 shrink-0" size={20} />
                <div>
                  <strong className="block text-slate-900 mb-1 font-semibold">Machine Readable</strong>
                  <span className="text-slate-600 leading-relaxed">No complex columns, graphics, or weird fonts that confuse HR algorithms and ATS parsers.</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="text-emerald-500 mt-1 shrink-0" size={20} />
                <div>
                  <strong className="block text-slate-900 mb-1 font-semibold">Action-Oriented Format</strong>
                  <span className="text-slate-600 leading-relaxed">Forces you to use the "X, Y, Z" format (Accomplished [X] as measured by [Y], by doing [Z]).</span>
                </div>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-slate-200">
              <a 
                href="https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 bg-slate-900 text-white font-medium py-3.5 px-6 rounded-lg hover:bg-slate-800 transition-colors flex justify-center items-center gap-2"
              >
                <Download size={18} /> Overleaf (LaTeX)
              </a>
              <a 
                href="https://docs.google.com/document/d/1vAEPk8T-R-_pZ7Q0rFvI0-aC6n8e-M7i/edit?usp=sharing&ouid=102431792622915809710&rtpof=true&sd=true" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 bg-white text-slate-700 border border-slate-300 font-medium py-3.5 px-6 rounded-lg hover:bg-slate-50 transition-colors flex justify-center items-center gap-2"
              >
                <FileText size={18} /> Google Docs
              </a>
            </div>
             
            <div className="mt-6 flex items-start gap-2 text-sm text-slate-500 bg-white p-4 rounded-lg border border-slate-200">
              <AlertCircle size={16} className="text-slate-400 shrink-0 mt-0.5" />
              <p>For the Google Docs version, click <strong>"File" &gt; "Make a copy"</strong> to edit your own version.</p>
            </div>
             
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
