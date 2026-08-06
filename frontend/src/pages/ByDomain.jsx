import React, { useState, useEffect } from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Search, Filter, BookOpen, Layers } from "lucide-react";

export default function ByDomain() {
  const { userToken } = useAuth();
  const navigate = useNavigate();

  const [domain, setDomain] = useState("");
  const [level, setLevel] = useState("");

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projects = [
    // ===== AI =====
    {
      id: 1,
      title: "Disease Prediction System",
      domain: "Artificial Intelligence",
      level: "Advanced",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
      description: "ML-based system to predict diseases using trained datasets with accuracy metrics.",
      price: "₹6,999",
    },
    {
      id: 2,
      title: "Face Recognition System",
      domain: "Artificial Intelligence",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=800",
      description: "Computer vision project using OpenCV for real-time face detection and recognition.",
      price: "₹5,999",
    },
    {
      id: 3,
      title: "Chatbot Assistant",
      domain: "Artificial Intelligence",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=800",
      description: "AI chatbot with NLP integration to answer queries and simulate conversations.",
      price: "₹4,999",
    },

    // ===== WEB =====
    {
      id: 4,
      title: "Online Voting System",
      domain: "Web Development",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
      description: "Secure MERN-based voting system with authentication and admin panel.",
      price: "₹3,999",
    },
    {
      id: 5,
      title: "E-Commerce Platform",
      domain: "Web Development",
      level: "Advanced",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
      description: "Full-stack platform with cart, payments, authentication, and dashboard.",
      price: "₹5,999",
    },
    {
      id: 6,
      title: "Portfolio Website",
      domain: "Web Development",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=800",
      description: "Personal portfolio website with responsive UI and project showcase.",
      price: "₹2,999",
    },

    // ===== CYBER =====
    {
      id: 7,
      title: "Intrusion Detection System",
      domain: "Cyber Security",
      level: "Advanced",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
      description: "Real-time network monitoring system using ML for detecting attacks.",
      price: "₹7,499",
    },
    {
      id: 8,
      title: "Password Strength Analyzer",
      domain: "Cyber Security",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&q=80&w=800",
      description: "Tool to evaluate password strength and suggest secure patterns.",
      price: "₹3,499",
    },
    {
      id: 9,
      title: "Secure File Encryption",
      domain: "Cyber Security",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1614064641913-6b71f2ff7114?auto=format&fit=crop&q=80&w=800",
      description: "Encrypt/decrypt files with authentication and data protection methods.",
      price: "₹4,999",
    },

    // ===== DATABASE =====
    {
      id: 10,
      title: "Student Management System",
      domain: "Database Systems",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      description: "CRUD-based system for managing student records with database integration.",
      price: "₹2,499",
    },
    {
      id: 11,
      title: "Hospital Database System",
      domain: "Database Systems",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800",
      description: "Manage patient records, reports, and operations using relational DB.",
      price: "₹4,499",
    },
    {
      id: 12,
      title: "Data Analytics Dashboard",
      domain: "Database Systems",
      level: "Advanced",
      image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=800",
      description: "Visual dashboard for analyzing large datasets with charts and insights.",
      price: "₹5,999",
    },
  ];

  const filteredProjects = projects.filter(
    (project) =>
      (!domain || project.domain === domain) &&
      (!level || project.level === level)
  );

  const handleBuyProject = (project) => {
    if (!userToken) {
      navigate("/LogIn");
      return;
    }

    const phoneNumber = "919482384644";
    const message = `
Hello Shiksha Source 👋

I am interested in this project:

📌 ${project.title}
📂 ${project.domain}
📊 Level: ${project.level}
💰 ${project.price}

Please share details.
`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900 flex flex-col">
      <NavBar />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 bg-white border-b border-slate-200 overflow-hidden">
        {/* Subtle background texture */}
        <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold mb-6 tracking-wide">
              <Layers size={14} />
              Domain Specialization
            </div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 mb-6">
              Projects by Domain.
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Explore specialized final year projects curated by experts. Select your field and discover production-grade codebases ready for deployment.
            </p>
          </div>
        </div>
      </section>

      {/* FILTER BAR */}
      <div className="bg-white border-b border-slate-200 sticky top-[72px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2 text-slate-700 font-medium text-sm w-full md:w-auto">
              <Filter size={18} className="text-slate-400" />
              <span>Filter Projects</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto flex-grow justify-end">
              <div className="relative w-full sm:w-64">
                <select
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm text-slate-700 cursor-pointer"
                >
                  <option value="">All Domains</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Cyber Security">Cyber Security</option>
                  <option value="Database Systems">Database Systems</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-400">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                </div>
              </div>

              <div className="relative w-full sm:w-64">
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm text-slate-700 cursor-pointer"
                >
                  <option value="">All Levels</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-400">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PROJECT GRID */}
      <section className="flex-grow py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          {filteredProjects.length === 0 ? (
            <div className="text-center py-24 bg-white rounded-2xl border border-slate-200 shadow-sm max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-100">
                <Search className="w-6 h-6 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">No projects found</h3>
              <p className="text-slate-500 mb-6">Try adjusting your filters to find what you're looking for.</p>
              <button 
                onClick={() => { setDomain(""); setLevel(""); }}
                className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-slate-300 transition-all flex flex-col h-full cursor-pointer shadow-sm hover:shadow-md"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover mix-blend-multiply opacity-90 transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"; }}
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-semibold px-2 py-1 rounded border border-slate-200/50 uppercase tracking-wider">
                        {project.domain}
                      </span>
                      <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-semibold px-2 py-1 rounded border border-slate-200/50 uppercase tracking-wider">
                        {project.level}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-semibold text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-slate-600 text-sm mb-8 flex-grow leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex justify-between items-center pt-6 border-t border-slate-100 mt-auto">
                      <div>
                        <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Project Price</div>
                        <div className="text-lg font-semibold text-slate-900">{project.price}</div>
                      </div>

                      <button
                        onClick={() => handleBuyProject(project)}
                        className="inline-flex items-center gap-1.5 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
                      >
                        Buy Project <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}