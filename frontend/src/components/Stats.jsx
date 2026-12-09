import React, { useEffect, useRef, useState } from "react";

const StatsSection = () => {
  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  const stats = [
    { value: 30, suffix: "+", label: "Projects Delivered" },
    { value: 60, suffix: "+", label: "Students Guided" },
    { value: 6, suffix: "+", label: "Colleges Served" },
    { value: 100, suffix: "%", label: "Client Satisfaction" },
  ];

  const [counts, setCounts] = useState(stats.map(() => 1));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
  }, []);

  useEffect(() => {
    if (!startCount) return;

    const intervals = stats.map((stat, index) => {
      return setInterval(() => {
        setCounts((prev) => {
          const updated = [...prev];
          if (updated[index] < stat.value) {
            updated[index] += Math.ceil(stat.value / 40);
          } else {
            updated[index] = stat.value;
          }
          return updated;
        });
      }, 40);
    });

    return () => intervals.forEach(clearInterval);
  }, [startCount]);

  return (
    <section ref={sectionRef} className="py-20 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs uppercase tracking-widest text-blue-600 mb-3 font-extrabold">
          Trust & Credibility
        </p>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Trusted by Students Across Multiple Institutions
        </h2>

        <p className="mt-4 text-slate-600 font-medium max-w-2xl mx-auto">
          We've successfully delivered high-quality academic solutions with
          consistent guidance, professional standards, and reliable support.
        </p>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={stat.label} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
              <h3 className="text-4xl font-extrabold text-blue-600">
                {counts[index]}
                {stat.suffix}
              </h3>
              <p className="text-sm font-semibold text-slate-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;