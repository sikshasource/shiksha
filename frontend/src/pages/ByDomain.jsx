import React, { useState } from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Search, Filter, BookOpen } from "lucide-react";

export default function ByDomain() {
  const { userToken } = useAuth();
  const navigate = useNavigate();

  const [domain, setDomain] = useState("");
  const [level, setLevel] = useState("");

  const projects = [
    // ===== AI =====
    {
      id: 1,
      title: "Disease Prediction System",
      domain: "Artificial Intelligence",
      level: "Advanced",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
      description:
        "ML-based system to predict diseases using trained datasets with accuracy metrics.",
      price: "₹6,999",
    },
    {
      id: 2,
      title: "Face Recognition System",
      domain: "Artificial Intelligence",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=800",
      description:
        "Computer vision project using OpenCV for real-time face detection and recognition.",
      price: "₹5,999",
    },
    {
      id: 3,
      title: "Chatbot Assistant",
      domain: "Artificial Intelligence",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=800",
      description:
        "AI chatbot with NLP integration to answer queries and simulate conversations.",
      price: "₹4,999",
    },

    // ===== WEB =====
    {
      id: 4,
      title: "Online Voting System",
      domain: "Web Development",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
      description:
        "Secure MERN-based voting system with authentication and admin panel.",
      price: "₹3,999",
    },
    {
      id: 5,
      title: "E-Commerce Platform",
      domain: "Web Development",
      level: "Advanced",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
      description:
        "Full-stack platform with cart, payments, authentication, and dashboard.",
      price: "₹5,999",
    },
    {
      id: 6,
      title: "Portfolio Website",
      domain: "Web Development",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=800",
      description:
        "Personal portfolio website with responsive UI and project showcase.",
      price: "₹2,999",
    },

    // ===== CYBER =====
    {
      id: 7,
      title: "Intrusion Detection System",
      domain: "Cyber Security",
      level: "Advanced",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
      description:
        "Real-time network monitoring system using ML for detecting attacks.",
      price: "₹7,499",
    },
    {
      id: 8,
      title: "Password Strength Analyzer",
      domain: "Cyber Security",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&q=80&w=800",
      description:
        "Tool to evaluate password strength and suggest secure patterns.",
      price: "₹3,499",
    },
    {
      id: 9,
      title: "Secure File Encryption",
      domain: "Cyber Security",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1614064641913-6b71f2ff7114?auto=format&fit=crop&q=80&w=800",
      description:
        "Encrypt/decrypt files with authentication and data protection methods.",
      price: "₹4,999",
    },

    // ===== DATABASE =====
    {
      id: 10,
      title: "Student Management System",
      domain: "Database Systems",
      level: "Beginner",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      description:
        "CRUD-based system for managing student records with database integration.",
      price: "₹2,499",
    },
    {
      id: 11,
      title: "Hospital Database System",
      domain: "Database Systems",
      level: "Intermediate",
      image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800",
      description:
        "Manage patient records, reports, and operations using relational DB.",
      price: "₹4,499",
    },
    {
      id: 12,
      title: "Data Analytics Dashboard",
      domain: "Database Systems",
      level: "Advanced",
      image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=800",
      description:
        "Visual dashboard for analyzing large datasets with charts and insights.",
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
      navigate("/signin");
      return;
    }

    const phoneNumber = "9194823084644";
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
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-200 selection:text-blue-900 flex flex-col">
      <NavBar />

      {/* PREMIUM HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-slate-900 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-600 blur-[150px] opacity-30 mix-blend-screen"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600 blur-[120px] opacity-30 mix-blend-screen"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 font-semibold text-sm mb-6 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
            <BookOpen className="w-4 h-4" />
            Curated by Experts
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Explore Projects <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
              By Domain
            </span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Select your specialized field and discover top-tier final year projects designed to give you a competitive edge.
          </p>
        </div>
      </section>

      {/* FILTER BAR - FLOATING */}
      <div className="max-w-5xl mx-auto px-6 w-full relative z-20 -mt-10 mb-12">
        <div className="bg-white p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-3 text-slate-500 font-semibold px-2 w-full md:w-auto">
            <Filter className="w-5 h-5 text-blue-500" />
            Filter Projects
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto flex-grow justify-end">
            <div className="relative w-full sm:w-64">
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full appearance-none px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-slate-700 font-medium cursor-pointer"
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
                className="w-full appearance-none px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-slate-700 font-medium cursor-pointer"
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

      {/* PROJECT GRID */}
      <section className="flex-grow pb-24">
        <div className="max-w-7xl mx-auto px-6">
          
          {filteredProjects.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm animate-fadeIn">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No projects found</h3>
              <p className="text-slate-500">Try adjusting your filters to find what you're looking for.</p>
              <button 
                onClick={() => { setDomain(""); setLevel(""); }}
                className="mt-6 text-blue-600 font-semibold hover:text-blue-700 hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] border border-slate-100 transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full animate-slideUp"
                >
                  {/* Image Container with Badges */}
                  <div className="relative h-56 overflow-hidden bg-slate-100">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent z-10"></div>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e) => { e.target.src = "https://via.placeholder.com/600x400?text=Project+Image"; }}
                    />
                    <div className="absolute bottom-4 left-4 right-4 z-20 flex gap-2 flex-wrap">
                      <span className="bg-white/20 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20 shadow-sm">
                        {project.domain}
                      </span>
                      <span className="bg-white/20 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20 shadow-sm">
                        {project.level}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-bold text-xl text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-slate-500 text-sm mb-6 flex-grow leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex justify-between items-center pt-5 border-t border-slate-100 mt-auto">
                      <div className="flex flex-col">
                        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">Price</span>
                        <span className="text-xl font-black text-slate-900">{project.price}</span>
                      </div>

                      <button
                        onClick={() => handleBuyProject(project)}
                        className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-all active:scale-95 shadow-md shadow-blue-200"
                      >
                        Buy Now <ArrowRight className="w-4 h-4" />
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