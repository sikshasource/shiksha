import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X, Sparkles, ArrowRight } from "lucide-react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

export default function ProjectGallerySlider() {
  const [current, setCurrent] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
    }, 10000); // 10 seconds per slide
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
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900 flex flex-col">
      <NavBar />
      
      <main className="flex-1 pt-32 pb-24 lg:pt-40 lg:pb-32 bg-slate-50 border-b border-slate-100 relative">
        {/* Subtle grid background */}
        <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          
          {/* Header */}
          <div className="max-w-2xl mb-16">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 mb-6">
              Projects that passed with distinction.
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Explore real academic deliverables built by our team for students. High-quality codebases, proper documentation, and successful vivas.
            </p>
          </div>

          {/* Main Card Carousel */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="grid lg:grid-cols-2">
              
              {/* Images Grid */}
              <div className="p-8 lg:p-12 bg-slate-50 border-r border-slate-200 flex flex-col justify-center">
                <div className="grid grid-cols-2 gap-4">
                  {projects[current].images.map((img, index) => (
                    <div 
                      key={index}
                      className={`overflow-hidden rounded-xl border border-slate-200 bg-white cursor-pointer group ${index === 0 ? 'col-span-2 aspect-video' : 'aspect-video'}`}
                      onClick={() => setSelectedImage(img)}
                    >
                      <img
                        src={img}
                        alt="Project Screenshot"
                        className="w-full h-full object-cover opacity-90 mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"; }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Content Panel */}
              <div className="p-8 lg:p-12 flex flex-col justify-center relative">
                
                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 rounded bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-200 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Fully Explained
                  </span>
                  <span className="px-3 py-1 rounded bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-200 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Viva Ready
                  </span>
                </div>

                <h3 className="text-3xl font-semibold text-slate-900 mb-4 leading-tight">
                  {projects[current].title}
                </h3>

                <p className="text-slate-600 text-lg leading-relaxed mb-10">
                  {projects[current].description}
                </p>

                {/* Student Attribution */}
                <div className="mt-auto">
                  <div className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">Delivered To</div>
                  <div className="inline-flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-700 font-bold">
                      {projects[current].student.charAt(0)}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900 block">{projects[current].student}</span>
                      <span className="text-xs text-slate-500">Verified Student</span>
                    </div>
                  </div>
                </div>

                {/* Carousel Controls */}
                <div className="absolute bottom-8 right-8 lg:bottom-12 lg:right-12 flex gap-3">
                  <button
                    onClick={prevSlide}
                    className="w-10 h-10 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="w-10 h-10 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
                
              </div>
            </div>
          </div>
          
          {/* Slider Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {projects.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  current === idx ? "w-8 bg-slate-900" : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

        </div>
      </main>

      {/* Lightbox Overlay */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-slate-900/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-12 animate-fadeIn">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors"
          >
            <X size={24} />
          </button>

          <img
            src={selectedImage}
            alt="Expanded view"
            className="max-w-full max-h-full rounded-lg shadow-2xl object-contain border border-white/10"
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200"; }}
          />
        </div>
      )}

      <Footer />
    </div>
  );
}