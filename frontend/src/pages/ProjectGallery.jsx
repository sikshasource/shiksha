import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X, Sparkles } from "lucide-react";

export default function ProjectGallerySlider() {
  const [current, setCurrent] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  const projects = [
    {
      id: 1,
      title: "AI-Based Disease Prediction System",
      student: "Shravani",
      description:
        "A complete machine learning project with real-time prediction, evaluation metrics, and full explanation for viva.",
      images: [
        "/Images/project_images/ML_HEALTH_PREDICTION/image 347.png",
        "/Images/project_images/ML_HEALTH_PREDICTION/image 353.png",
        "/Images/project_images/ML_HEALTH_PREDICTION/image 354.png",
      ],
    },
    {
      id: 2,
      title: "MERN Stack Mock Interview Platform",
      student: "Nachiketa NR",
      description:
        "A full-stack platform designed to simulate real interviews and prepare students for placement-level questions.",
      images: [
        "/Images/project_images/Mock-Interview/Screenshot_26-9-2025_1993_localhost 1.png",
        "/Images/project_images/Mock-Interview/Screenshot_26-9-2025_19135_localhost 1.png",
        "/Images/project_images/Mock-Interview/Screenshot_26-9-2025_191313_localhost 1.png",
      ],
    },
    {
      id: 3,
      title: "Ad Conversion Analytics System",
      student: "Srinivas",
      description:
        "Real-time data tracking and analytics dashboard for social media campaigns with actionable insights.",
      images: [
        "/Images/project_images/Ad Analytics/image 349.png",
        "/Images/project_images/Ad Analytics/image 351.png",
        "/Images/project_images/Ad Analytics/image 352.png",
      ],
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % projects.length);
    }, 20000);
    return () => clearInterval(interval);
  }, [projects.length]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? projects.length - 1 : prev - 1
    );
  };

  return (
    <>
      <section className="relative py-28 bg-white overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* Header */}
          <div className="text-center mb-16 animate-slideUp">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-semibold text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              Real Work. Real Results.
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
              Projects That{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Actually Got Approved
              </span>
            </h2>

            <p className="mt-6 text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
              These aren’t templates. These are real student projects —
              completed, explained, and successfully submitted with confidence.
            </p>
          </div>

          {/* Main Card Carousel */}
          <div className="relative max-w-6xl mx-auto">
            <div className="group bg-white rounded-3xl shadow-[0_20px_60px_rgb(0,0,0,0.05)] border border-slate-100 p-8 md:p-12 grid md:grid-cols-2 gap-12 items-center transition-all duration-500 hover:shadow-[0_20px_60px_rgb(0,0,0,0.08)]">
              
              {/* Images Grid */}
              <div className="grid grid-cols-2 gap-4">
                {projects[current].images.map((img, index) => (
                  <div 
                    key={index}
                    className={`overflow-hidden rounded-2xl shadow-sm border border-slate-100 cursor-pointer ${index === 0 ? 'col-span-2 h-64' : 'h-32'}`}
                    onClick={() => setSelectedImage(img)}
                  >
                    <img
                      src={img}
                      alt="Project Screenshot"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                      onError={(e) => { e.target.src = "https://via.placeholder.com/600x400?text=Project+Preview"; }}
                    />
                  </div>
                ))}
              </div>

              {/* Content Panel */}
              <div className="flex flex-col justify-center h-full">
                <h3 className="text-3xl font-bold text-slate-900 mb-4 leading-tight">
                  {projects[current].title}
                </h3>

                <p className="text-slate-500 text-lg leading-relaxed mb-8">
                  {projects[current].description}
                </p>

                {/* Trust badges */}
                <div className="flex flex-wrap gap-3 mb-8">
                  <span className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-sm font-semibold border border-blue-100 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span> Fully Explained
                  </span>
                  <span className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl text-sm font-semibold border border-emerald-100 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Viva Ready
                  </span>
                  <span className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl text-sm font-semibold border border-indigo-100 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span> Approved
                  </span>
                </div>

                {/* Student Attribution */}
                <div className="mt-auto inline-flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100 w-fit">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
                    {projects[current].student.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Developed for</p>
                    <p className="text-slate-900 font-semibold">{projects[current].student}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Controls */}
            <button
              onClick={prevSlide}
              className="absolute -left-5 md:-left-8 top-1/2 -translate-y-1/2 bg-white text-slate-600 shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-4 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 active:scale-95 border border-slate-100 z-20"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={nextSlide}
              className="absolute -right-5 md:-right-8 top-1/2 -translate-y-1/2 bg-white text-slate-600 shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-4 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 active:scale-95 border border-slate-100 z-20"
            >
              <ChevronRight size={24} />
            </button>

            {/* Pagination Dots */}
            <div className="flex justify-center mt-12 gap-3">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    current === index
                      ? "bg-blue-600 w-8"
                      : "bg-slate-200 w-2.5 hover:bg-blue-300"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Bottom CTA (ADDED FOR CONVERSION) */}
          <div className="text-center mt-24 max-w-2xl mx-auto bg-slate-50 rounded-3xl p-10 border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              Want a Project Like This?
            </h3>
            <p className="text-slate-500 text-lg mb-8">
              Get your personalized project plan with complete guidance from start to finish.
            </p>

            <a
              href="https://wa.me/9194823084644"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-slate-200 hover:-translate-y-1 active:scale-95"
            >
              Get My Project Plan <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* IMAGE MODAL */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-slate-900/90 backdrop-blur-md flex items-center justify-center z-[100] p-6 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-blue-400 transition-colors bg-white/10 p-2 rounded-full backdrop-blur-sm"
            >
              <X size={24} />
            </button>

            <img
              src={selectedImage}
              alt="Project Full Preview"
              className="w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
}