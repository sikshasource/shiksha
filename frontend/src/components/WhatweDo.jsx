import React, { useEffect, useRef, useState } from "react";
import { Code, FileText, Shield } from "lucide-react";

const WhatweDo = ({
  services = [
    {
      title: "Project Development",
      desc: "Get a fully working, industry-level project built with you — not just for you.",
      icon: Code,
    },
    {
      title: "IEEE Documentation",
      desc: "Complete research paper, report, and PPT crafted exactly as universities expect.",
      icon: FileText,
    },
    {
      title: "Cyber Security Solutions",
      desc: "Secure, tested implementations with real-world relevance and clarity.",
      icon: Shield,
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

  return (
    <section
      ref={sectionRef}
      className="relative py-24 bg-slate-50 overflow-hidden"
    >
      {/* background accents */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-30 -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Eyebrow */}
        <p className="text-xs uppercase tracking-[0.25em] text-blue-700 mb-4 font-semibold">
          What We Actually Do
        </p>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
          Everything You Need To{" "}
          <span className="text-blue-700">Complete Your Project</span>
        </h2>

        {/* Subtext */}
        <p className="mt-5 text-gray-600 max-w-2xl mx-auto leading-relaxed text-lg">
          From idea to final submission — we guide, build, explain, and prepare you
          so you don’t just submit your project… you confidently own it.
        </p>

        {/* Services Grid */}
        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className={`
                  group relative bg-white border border-gray-100 rounded-2xl p-8 text-left
                  transform transition-all duration-700 ease-out
                  ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-12 opacity-0"
                  }
                  hover:shadow-2xl hover:-translate-y-3 hover:border-blue-100
                `}
                style={{
                  transitionDelay: `${index * 120}ms`,
                }}
              >
                {/* hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

                {/* Icon */}
                <div className="relative w-14 h-14 flex items-center justify-center rounded-xl bg-blue-50 mb-6 transition-all duration-300 group-hover:bg-blue-600 group-hover:scale-110">
                  <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition duration-300" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 relative z-10">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm text-gray-600 leading-relaxed relative z-10">
                  {service.desc}
                </p>

                {/* micro CTA */}
                <p className="mt-5 text-sm text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition duration-300">
                  Learn more →
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Reinforcement */}
        <div className="mt-16">
          <p className="text-sm text-gray-500">
            You don’t need to figure it out alone. We’ve done this hundreds of times.
          </p>
        </div>

        {/* Disclaimer */}
        <p className="mt-6 text-xs text-gray-500 max-w-4xl mx-auto leading-relaxed">
          Scope, timelines, and pricing vary based on project complexity and
          academic requirements. Every project is evaluated individually to ensure
          the right level of support and delivery.
        </p>
      </div>
    </section>
  );
};

export default WhatweDo;