import React from 'react';
import { CheckCircle, Rocket, Play, ArrowRight } from 'lucide-react';

const Test = () => {
  const handleScrollToProject = () => {
    const element = document.getElementById("custom-project");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const trustFeatures = [
    "100% Explanation Support",
    "Viva Ready Materials",
    "Guaranteed On-Time"
  ];

  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-24 lg:pt-24 lg:pb-32">
      {/* Background Decoration - Molly Anderson's subtle touch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-50 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] rounded-full bg-indigo-50 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* LEFT CONTENT - Greg "Joz" Joswiak's Persuasive Copy */}
          <div className="flex-1 text-center lg:text-left">
            
            {/* Social Proof Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8 animate-fade-in">
              <Rocket className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-semibold text-blue-700 tracking-wide uppercase">
                Trusted by 500+ Engineering Students
              </span>
            </div>

            {/* Main Headline - Bold, Direct, Apple-esque */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
              Your Final Year Project.{' '}
              <br />
              <span className="text-blue-600">Perfected.</span>
            </h1>

            {/* Sub-headline - Solving the pain point immediately */}
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0">
              Stop stressing over code and documentation. Get industry-grade projects with{' '}
              <span className="font-semibold text-slate-900">
                full explanation, viva prep, and 100% delivery guarantee
              </span>{' '}
              — even if you've never written a line of code.
            </p>

            {/* Trust Badges - Molly Anderson's clean layout */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-y-4 gap-x-8 mb-10">
              {trustFeatures.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 group">
                  <CheckCircle className="w-5 h-5 text-green-500 group-hover:scale-110 transition-transform" />
                  <span className="text-slate-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Group - High Conversion Focus */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button 
                onClick={handleScrollToProject}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xl shadow-blue-200 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2"
              >
                Get Your Free Project Plan
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-slate-200 hover:border-blue-600 text-slate-700 hover:text-blue-600 font-bold rounded-xl transition-all flex items-center justify-center gap-2">
                <Play className="w-4 h-4 fill-current" />
                View Sample Projects
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE - Molly Anderson's Visual Hierarchy */}
          <div className="flex-1 relative w-full max-w-xl lg:max-w-none">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1000" 
                alt="Students collaborating on a project" 
                className="w-full h-auto object-cover"
              />
              {/* Floating Success Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/20 flex items-center gap-4 animate-bounce-slow">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Project Approved!</p>
                  <p className="text-xs text-slate-500">Documentation & Viva Ready</p>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-100 rounded-full -z-10 animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-indigo-50 rounded-full -z-10" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Test;