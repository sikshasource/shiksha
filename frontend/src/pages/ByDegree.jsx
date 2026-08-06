import React, { useState, useEffect } from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Search, Filter, GraduationCap } from "lucide-react";

export default function ByDegree() {
  const { userToken } = useAuth();
  const navigate = useNavigate();

  const [degree, setDegree] = useState("");
  const [semester, setSemester] = useState("");

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projects = [
    // ===== B.TECH =====
    {
      id: 1,
      title: "AI Chatbot System",
      degree: "B.Tech",
      semester: "8",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
      description: "AI chatbot with NLP, real-time responses, and full explanation for viva.",
      price: "₹4,999",
    },
    {
      id: 2,
      title: "Smart Traffic Control System",
      degree: "B.Tech",
      semester: "7",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
      description: "IoT + AI based traffic signal system to reduce congestion dynamically.",
      price: "₹5,999",
    },
    {
      id: 3,
      title: "Cloud File Storage System",
      degree: "B.Tech",
      semester: "6",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800",
      description: "Secure cloud-based file system with authentication and encryption.",
      price: "₹5,499",
    },

    // ===== BCA =====
    {
      id: 4,
      title: "E-Commerce Website",
      degree: "BCA",
      semester: "6",
      image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800",
      description: "Complete MERN platform with cart, payments, and admin dashboard.",
      price: "₹3,499",
    },
    {
      id: 5,
      title: "Student Portal System",
      degree: "BCA",
      semester: "5",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800",
      description: "Portal for managing student data, results, and attendance.",
      price: "₹2,999",
    },
    {
      id: 6,
      title: "Online Quiz Platform",
      degree: "BCA",
      semester: "4",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
      description: "Interactive quiz system with timer, scoring, and analytics.",
      price: "₹3,499",
    },

    // ===== MCA =====
    {
      id: 7,
      title: "Hospital Management System",
      degree: "MCA",
      semester: "4",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800",
      description: "Full system with patient records, reports, and admin dashboard.",
      price: "₹5,999",
    },
    {
      id: 8,
      title: "Job Portal System",
      degree: "MCA",
      semester: "3",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800",
      description: "Job listing platform with recruiter and applicant dashboards.",
      price: "₹5,499",
    },
    {
      id: 9,
      title: "AI Resume Analyzer",
      degree: "MCA",
      semester: "2",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
      description: "AI tool that analyzes resumes and gives improvement suggestions.",
      price: "₹6,499",
    },

    // ===== MBA =====
    {
      id: 10,
      title: "Sales Forecast Dashboard",
      degree: "MBA",
      semester: "4",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      description: "Analytics dashboard for predicting sales trends using data insights.",
      price: "₹4,999",
    },
    {
      id: 11,
      title: "Customer Relationship System",
      degree: "MBA",
      semester: "3",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
      description: "CRM system for managing leads, clients, and communication.",
      price: "₹4,499",
    },
    {
      id: 12,
      title: "Marketing Campaign Analyzer",
      degree: "MBA",
      semester: "2",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800",
      description: "Analyze campaign performance with reports and visualization.",
      price: "₹4,999",
    },
  ];

  const filteredProjects = projects.filter(
    (project) =>
      (!degree || project.degree === degree) &&
      (!semester || project.semester === semester)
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
🎓 ${project.degree}
📅 Semester: ${project.semester}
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
        <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold mb-6 tracking-wide">
              <GraduationCap size={14} />
              Academic Requirements
            </div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 mb-6">
              Projects by Degree.
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Find the perfect project that matches your specific academic degree and semester requirements. Built to pass every university standard.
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
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm text-slate-700 cursor-pointer"
                >
                  <option value="">All Degrees</option>
                  <option value="B.Tech">B.Tech</option>
                  <option value="BCA">BCA</option>
                  <option value="MCA">MCA</option>
                  <option value="MBA">MBA</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-400">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                </div>
              </div>

              <div className="relative w-full sm:w-64">
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm text-slate-700 cursor-pointer"
                >
                  <option value="">All Semesters</option>
                  {[2,3,4,5,6,7,8].map(sem => (
                    <option key={sem} value={String(sem)}>Semester {sem}</option>
                  ))}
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
                onClick={() => { setDegree(""); setSemester(""); }}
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
                  <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover mix-blend-multiply opacity-90 transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"; }}
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-semibold px-2 py-1 rounded border border-slate-200/50 uppercase tracking-wider">
                        {project.degree}
                      </span>
                      <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-semibold px-2 py-1 rounded border border-slate-200/50 uppercase tracking-wider">
                        SEM {project.semester}
                      </span>
                    </div>
                  </div>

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