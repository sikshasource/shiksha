import React, { useEffect, useRef, useState } from "react";
import { Code, FileText, Shield } from "lucide-react";

const WhatweDo = ({
  services = [
    {
      title: "Project Development",
      desc: "Get a fully working, industry-level project built with you — not just for you.",
      icon: Code,
      color: "blue",
    },
    {
      title: "IEEE Documentation",
      desc: "Complete research paper, report, and PPT crafted exactly as universities expect.",
      icon: FileText,
      color: "purple",
    },
    {
      title: "Cyber Security Solutions",
      desc: "Secure, tested implementations with real-world relevance and clarity.",
      icon: Shield,
      color: "emerald",
    },
  ],
}) => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
  }, []);

  const colorMap = {
    blue: {
      bg: "bg-blue-50 text-blue-600 border-blue-100",
      text: "text-blue-600",
      hover: "group-hover:bg-blue-600",
      gradient: "from-blue-600 to-indigo-600",
    },
    purple: {
      bg: "bg-purple-50 text-purple-600 border-purple-100",
      text: "text-purple-600",
      hover: "group-hover:bg-purple-600",
      gradient: "from-purple-600 to-pink-600",
    },
    emerald: {
      bg: "bg-emerald-50 text-emerald-600 border-emerald-100",
      text: "text-emerald-600",
      hover: "group-hover:bg-emerald-600",
      gradient: "from-emerald-600 to-teal-600",
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 bg-slate-50/80 overflow-hidden border-y border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Eyebrow */}
        <p className="text-xs uppercase tracking-[0.25em] text-blue-600 mb-4 font-extrabold">
          What We Actually Do
        </p>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          Everything You Need To{" "}
          <span className="text-blue-600">Complete Your Project</span>
        </h2>

        {/* Subtext */}
        <p className="mt-4 text-slate-600 max-w-2xl mx-auto leading-relaxed text-base font-medium">
          From idea to final submission — we guide, build, explain, and prepare you
          so you don't just submit your project… you confidently own it.
        </p>

        {/* Services Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            const colors = colorMap[service.color] || colorMap.blue;

            return (
              <div
                key={service.title}
                className={`
                  group relative bg-white rounded-3xl p-8 text-left border border-slate-200/80 shadow-sm
                  hover:shadow-md hover:border-blue-300 transform transition-all duration-500 ease-out
                  ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-12 opacity-0"
                  }
                `}
                style={{
                  transitionDelay: `${index * 120}ms`,
                }}
              >
                {/* Gradient top border on hover */}
                <div className={`absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl bg-gradient-to-r ${colors.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                {/* Icon */}
                <div className={`relative w-14 h-14 flex items-center justify-center rounded-2xl border ${colors.bg} mb-6 transition-all duration-300 ${colors.hover} group-hover:scale-105`}>
                  <Icon className={`w-6 h-6 ${colors.text} group-hover:text-white transition duration-300`} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 relative z-10">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm text-slate-600 leading-relaxed font-medium relative z-10">
                  {service.desc}
                </p>

                {/* micro CTA */}
                <p className={`mt-4 text-xs ${colors.text} font-bold opacity-0 group-hover:opacity-100 transition duration-300`}>
                  Learn more →
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Reinforcement */}
        <div className="mt-14">
          <p className="text-sm font-semibold text-slate-500">
            You don't need to figure it out alone. We've done this hundreds of times.
          </p>
        </div>

        {/* Disclaimer */}
        <p className="mt-4 text-xs text-slate-400 max-w-4xl mx-auto leading-relaxed font-medium">
          Scope, timelines, and pricing vary based on project complexity and
          academic requirements. Every project is evaluated individually to ensure
          the right level of support and delivery.
        </p>
      </div>
    </section>
  );
};

export default WhatweDo;