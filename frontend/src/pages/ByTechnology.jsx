import React, { useState } from "react";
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

  const projects = [
    // ===== MERN =====
    {
      id: 1,
      title: "MERN E-Commerce Platform",
      technology: "MERN",
      type: "Web Application",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
      description:
        "Full-stack e-commerce system with authentication, cart, payment integration, and admin dashboard.",
      price: "₹5,999",
    },
    {
      id: 2,
      title: "Job Application Tracker (SaaS)",
      technology: "MERN",
      type: "Web Application",
      image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=800",
      description:
        "Track job applications with analytics dashboard, status pipeline, and automated reminders.",
      price: "₹6,499",
    },
    {
      id: 3,
      title: "Mock Interview Platform",
      technology: "MERN",
      type: "Web Application",
      image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800",
      description:
        "Role-based interview system with question bank, evaluation, and real-time feedback.",
      price: "₹5,499",
    },

    // ===== PYTHON =====
    {
      id: 4,
      title: "Disease Prediction System",
      technology: "Python",
      type: "AI/ML",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
      description:
        "ML-based system predicting diseases using trained datasets with accuracy metrics.",
      price: "₹6,499",
    },
    {
      id: 5,
      title: "Stock Price Prediction",
      technology: "Python",
      type: "AI/ML",
      image: "https://images.unsplash.com/photo-1649180556628-9ba704115795?auto=format&fit=crop&q=80&w=800",
      description:
        "Time-series prediction model using LSTM for stock forecasting and visualization.",
      price: "₹6,999",
    },
    {
      id: 6,
      title: "Face Recognition System",
      technology: "Python",
      type: "AI/ML",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=800",
      description:
        "Computer vision system for face detection and recognition using OpenCV.",
      price: "₹5,999",
    },

    // ===== JAVA =====
    {
      id: 7,
      title: "Android Attendance App",
      technology: "Java",
      type: "Mobile Application",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
      description:
        "Mobile app for attendance tracking with login system and admin panel.",
      price: "₹4,499",
    },
    {
      id: 8,
      title: "Online Banking System",
      technology: "Java",
      type: "Web Application",
      image: "https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&q=80&w=800",
      description:
        "Secure banking system with transactions, authentication, and database integration.",
      price: "₹5,499",
    },
    {
      id: 9,
      title: "Library Management System",
      technology: "Java",
      type: "Desktop Application",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
      description:
        "System to manage books, users, and transactions with full CRUD operations.",
      price: "₹4,999",
    },

    // ===== NODE =====
    {
      id: 10,
      title: "Cloud File Storage System",
      technology: "Node.js",
      type: "Cloud Application",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800",
      description:
        "Secure file upload system with authentication and encryption support.",
      price: "₹5,499",
    },
    {
      id: 11,
      title: "Real-Time Chat App",
      technology: "Node.js",
      type: "Web Application",
      image: "https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?auto=format&fit=crop&q=80&w=800",
      description:
        "Socket-based real-time chat application with rooms and notifications.",
      price: "₹5,999",
    },
    {
      id: 12,
      title: "API Based Task Manager",
      technology: "Node.js",
      type: "Web Application",
      image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=800",
      description:
        "REST API-based task manager with authentication and CRUD operations.",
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

    const phoneNumber = "9194823084644";
    const message = `
Hello Shiksha Source 👋

I am interested in this project:

📌 ${project.title}
💻 ${project.technology}
📂 ${project.type}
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
            <Code2 className="w-4 h-4" />
            Curated by Experts
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Explore Projects <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
              By Technology
            </span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Pick your preferred tech stack and explore real-world applications built for students like you.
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
                value={technology}
                onChange={(e) => setTechnology(e.target.value)}
                className="w-full appearance-none px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-slate-700 font-medium cursor-pointer"
              >
                <option value="">All Technologies</option>
                <option value="MERN">MERN</option>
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
                className="w-full appearance-none px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-slate-700 font-medium cursor-pointer"
              >
                <option value="">All Types</option>
                <option value="Web Application">Web App</option>
                <option value="Mobile Application">Mobile</option>
                <option value="AI/ML">AI/ML</option>
                <option value="Cloud Application">Cloud</option>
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
                onClick={() => { setTechnology(""); setProjectType(""); }}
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
                        {project.technology}
                      </span>
                      <span className="bg-white/20 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20 shadow-sm">
                        {project.type}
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