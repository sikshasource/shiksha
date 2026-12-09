import React, { useEffect } from "react";
import Surface from "../components/ui/Surface";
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

      <main id="main-content" tabIndex={-1} className="flex-grow interior-hero interior-hero--resource">
        <div className="ui-container interior-resource">
          <h1 className="interior-title">
            ATS-friendly resume template
          </h1>
          
          <p className="interior-lead mb-8">
            Use Jake’s Resume to organize your experience in a clean, single-column format that applicant tracking systems can parse.
          </p>

          <Surface>
            
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-200">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                <Sparkles size={20} />
              </div>
              <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Why this template?</h2>
            </div>
             
            <ul className="space-y-6 text-slate-700 mb-10">
              <li className="flex items-start gap-4">
                <CheckCircle className="text-emerald-500 mt-1 shrink-0" size={20} />
                <div>
                  <strong className="block text-slate-900 mb-1 font-semibold">Familiar résumé structure</strong>
                  <span className="text-slate-600 leading-relaxed">Uses conventional sections for education, experience, projects and technical skills.</span>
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
                className="ui-button flex-1"
              >
                <Download size={18} /> Overleaf (LaTeX)
              </a>
              <a 
                href="https://docs.google.com/document/d/1vAEPk8T-R-_pZ7Q0rFvI0-aC6n8e-M7i/edit?usp=sharing&ouid=102431792622915809710&rtpof=true&sd=true" 
                target="_blank" 
                rel="noopener noreferrer"
                className="ui-button ui-button--outline flex-1"
              >
                <FileText size={18} /> Google Docs
              </a>
            </div>
             
            <div className="mt-6 flex items-start gap-2 text-sm text-slate-500 bg-white p-4 rounded-lg border border-slate-200">
              <AlertCircle size={16} className="text-slate-400 shrink-0 mt-0.5" />
              <p>For the Google Docs version, click <strong>"File" &gt; "Make a copy"</strong> to edit your own version.</p>
            </div>
             
          </Surface>
        </div>
      </main>

      <Footer />
    </div>
  );
}
