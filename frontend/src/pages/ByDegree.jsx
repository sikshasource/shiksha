import React, { useState } from "react";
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

  const projects = [
    // ===== B.TECH =====
    {
      id: 1,
      title: "AI Chatbot System",
      degree: "B.Tech",
      semester: "8",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
      description:
        "AI chatbot with NLP, real-time responses, and full explanation for viva.",
      price: "₹4,999",
    },
    {
      id: 2,
      title: "Smart Traffic Control System",
      degree: "B.Tech",
      semester: "7",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
      description:
        "IoT + AI based traffic signal system to reduce congestion dynamically.",
      price: "₹5,999",
    },
    {
      id: 3,
      title: "Cloud File Storage System",
      degree: "B.Tech",
      semester: "6",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800",
      description:
        "Secure cloud-based file system with authentication and encryption.",
      price: "₹5,499",
    },

    // ===== BCA =====
    {
      id: 4,
      title: "E-Commerce Website",
      degree: "BCA",
      semester: "6",
      image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800",
      description:
        "Complete MERN platform with cart, payments, and admin dashboard.",
      price: "₹3,499",
    },
    {
      id: 5,
      title: "Student Portal System",
      degree: "BCA",
      semester: "5",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800",
      description:
        "Portal for managing student data, results, and attendance.",
      price: "₹2,999",
    },
    {
      id: 6,
      title: "Online Quiz Platform",
      degree: "BCA",
      semester: "4",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
      description:
        "Interactive quiz system with timer, scoring, and analytics.",
      price: "₹3,499",
    },

    // ===== MCA =====
    {
      id: 7,
      title: "Hospital Management System",
      degree: "MCA",
      semester: "4",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800",
      description:
        "Full system with patient records, reports, and admin dashboard.",
      price: "₹5,999",
    },
    {
      id: 8,
      title: "Job Portal System",
      degree: "MCA",
      semester: "3",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800",
      description:
        "Job listing platform with recruiter and applicant dashboards.",
      price: "₹5,499",
    },
    {
      id: 9,
      title: "AI Resume Analyzer",
      degree: "MCA",
      semester: "2",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
      description:
        "AI tool that analyzes resumes and gives improvement suggestions.",
      price: "₹6,499",
    },

    // ===== MBA =====
    {
      id: 10,
      title: "Sales Forecast Dashboard",
      degree: "MBA",
      semester: "4",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      description:
        "Analytics dashboard for predicting sales trends using data insights.",
      price: "₹4,999",
    },
    {
      id: 11,
      title: "Customer Relationship System",
      degree: "MBA",
      semester: "3",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
      description:
        "CRM system for managing leads, clients, and communication.",
      price: "₹4,499",
    },
    {
      id: 12,
      title: "Marketing Campaign Analyzer",
      degree: "MBA",
      semester: "2",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800",
      description:
        "Analyze campaign performance with reports and visualization.",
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
      navigate("/signin");
      return;
    }

    const phoneNumber = "9194823084644";
    const message = `
Hello Shiksha Source 👋

I am interested in this project:

📌 ${project.title}
🎓 ${project.degree} - Semester ${project.semester}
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
            <GraduationCap className="w-4 h-4" />
            Curated by Experts
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Explore Projects <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
              By Degree
            </span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Select your academic degree and semester to discover projects perfectly aligned with your university curriculum.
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
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                className="w-full appearance-none px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-slate-700 font-medium cursor-pointer"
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
                className="w-full appearance-none px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-slate-700 font-medium cursor-pointer"
              >
                <option value="">All Semesters</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                  <option key={s} value={s}>Semester {s}</option>
                ))}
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
                onClick={() => { setDegree(""); setSemester(""); }}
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
                        {project.degree}
                      </span>
                      <span className="bg-white/20 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20 shadow-sm">
                        Sem {project.semester}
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