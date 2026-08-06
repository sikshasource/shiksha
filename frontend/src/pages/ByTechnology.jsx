import React, { useState, useEffect } from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Search, Filter, Code2 } from "lucide-react";

export default function ByTechnology() {
  const { userToken } = useAuth();
  const navigate = useNavigate();

  const [technology, setTechnology] = useState("");
  const [projectType, setProjectType] = useState("");

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projects = [
    // ===== MERN =====
    {
      id: 1,
      title: "MERN E-Commerce Platform",
      technology: "MERN",
      type: "Web Application",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
      description: "Full-stack e-commerce system with authentication, cart, payment integration, and admin dashboard.",
      price: "₹5,999",
    },
    {
      id: 2,
      title: "Job Application Tracker (SaaS)",
      technology: "MERN",
      type: "Web Application",
      image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=800",
      description: "Track job applications with analytics dashboard, status pipeline, and automated reminders.",
      price: "₹6,499",
    },
    {
      id: 3,
      title: "Mock Interview Platform",
      technology: "MERN",
      type: "Web Application",
      image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800",
      description: "Role-based interview system with question bank, evaluation, and real-time feedback.",
      price: "₹5,499",
    },

    // ===== PYTHON =====
    {
      id: 4,
      title: "Disease Prediction System",
      technology: "Python",
      type: "AI/ML",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
      description: "ML-based system predicting diseases using trained datasets with accuracy metrics.",
      price: "₹6,499",
    },
    {
      id: 5,
      title: "Stock Price Prediction",
      technology: "Python",
      type: "AI/ML",
      image: "https://images.unsplash.com/photo-1649180556628-9ba704115795?auto=format&fit=crop&q=80&w=800",
      description: "Time-series prediction model using LSTM for stock forecasting and visualization.",
      price: "₹6,999",
    },
    {
      id: 6,
      title: "Face Recognition System",
      technology: "Python",
      type: "AI/ML",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=800",
      description: "Computer vision system for face detection and recognition using OpenCV.",
      price: "₹5,999",
    },

    // ===== JAVA =====
    {
      id: 7,
      title: "Android Attendance App",
      technology: "Java",
      type: "Mobile Application",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
      description: "Mobile app for attendance tracking with login system and admin panel.",
      price: "₹4,499",
    },
    {
      id: 8,
      title: "Online Banking System",
      technology: "Java",
      type: "Web Application",
      image: "https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&q=80&w=800",
      description: "Secure banking system with transactions, authentication, and database integration.",
      price: "₹5,499",
    },
    {
      id: 9,
      title: "Library Management System",
      technology: "Java",
      type: "Desktop Application",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
      description: "System to manage books, users, and transactions with full CRUD operations.",
      price: "₹4,999",
    },

    // ===== NODE =====
    {
      id: 10,
      title: "Cloud File Storage System",
      technology: "Node.js",
      type: "Cloud Application",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800",
      description: "Secure file upload system with authentication and encryption support.",
      price: "₹5,499",
    },
    {
      id: 11,
      title: "Real-Time Chat App",
      technology: "Node.js",
      type: "Web Application",
      image: "https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?auto=format&fit=crop&q=80&w=800",
      description: "Socket-based real-time chat application with rooms and notifications.",
      price: "₹5,999",
    },
    {
      id: 12,
      title: "API Based Task Manager",
      technology: "Node.js",
      type: "Web Application",
      image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=800",
      description: "REST API-based task manager with authentication and CRUD operations.",
      price: "₹4,999",
    },
  ];

  const filteredProjects = projects.filter(
    (project) =>
      (!technology || project.technology === technology) &&
      (!projectType || project.type === projectType)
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
💻 Stack: ${project.technology}
📂 Type: ${project.type}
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
              <Code2 size={14} />
              Tech Stack Specific
            </div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 mb-6">
              Projects by Technology.
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Target your skills by selecting projects built on your preferred stack. From MERN to Python AI, we have production-ready codebases.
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
                  value={technology}
                  onChange={(e) => setTechnology(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm text-slate-700 cursor-pointer"
                >
                  <option value="">All Technologies</option>
                  <option value="MERN">MERN Stack</option>
                  <option value="Python">Python</option>
                  <option value="Java">Java</option>
                  <option value="Node.js">Node.js</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-400">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                </div>
              </div>

              <div className="relative w-full sm:w-64">
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm text-slate-700 cursor-pointer"
                >
                  <option value="">All Project Types</option>
                  <option value="Web Application">Web Application</option>
                  <option value="Mobile Application">Mobile Application</option>
                  <option value="Desktop Application">Desktop Application</option>
                  <option value="Cloud Application">Cloud Application</option>
                  <option value="AI/ML">AI / Machine Learning</option>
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
                onClick={() => { setTechnology(""); setProjectType(""); }}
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
                        {project.technology}
                      </span>
                      <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-semibold px-2 py-1 rounded border border-slate-200/50 uppercase tracking-wider">
                        {project.type}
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