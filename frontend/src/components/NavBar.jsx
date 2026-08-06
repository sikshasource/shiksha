import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ChevronDown, Menu, X, BookOpen, FileText, Code, Map, Briefcase } from "lucide-react";

const NavBar = () => {
  const [openBrowse, setOpenBrowse] = useState(false);
  const [openResources, setOpenResources] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const browseRef = useRef(null);
  const resourcesRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, userToken, logout } = useAuth();

  // Detect scroll for dynamic navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (browseRef.current && !browseRef.current.contains(e.target)) {
        setOpenBrowse(false);
      }
      if (resourcesRef.current && !resourcesRef.current.contains(e.target)) {
        setOpenResources(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Prevent scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileMenu ? "hidden" : "auto";
  }, [mobileMenu]);

  // Reset state on route change
  useEffect(() => {
    setOpenBrowse(false);
    setOpenResources(false);
    setMobileMenu(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  const activeClass = "text-blue-600 font-semibold";
  const normalClass = "text-slate-600 hover:text-blue-600 font-medium transition-colors duration-200";

  const formatName = (name) => name.charAt(0).toUpperCase() + name.slice(1);

  const displayName =
    user?.firstName ||
    user?.name ||
    (user?.email
      ? formatName(user.email.split("@")[0].replace(/[0-9]/g, "").replace(/[._]/g, ""))
      : "User");

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-white/90 backdrop-blur-lg border-b border-slate-200 shadow-sm py-0" 
            : "bg-white border-b border-slate-100 py-1"
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* LOGO */}
        <div
          onClick={() => handleNavigate("/")}
          className="cursor-pointer flex items-center shrink-0"
        >
          <img
            src="/Images/Header_Logo.png"
            alt="Shiksha Source Logo"
            className="w-32 sm:w-36 object-contain"
          />
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8 text-sm">
          
          <Link to="/" className={isActive("/") ? activeClass : normalClass}>
            Home
          </Link>

          {/* PROJECTS DROPDOWN */}
          <div className="relative" ref={browseRef}>
            <button
              onClick={() => {
                setOpenBrowse(!openBrowse);
                setOpenResources(false);
              }}
              className={`flex items-center gap-1 focus:outline-none ${
                ['/by-domain', '/by-degree', '/by-technology'].includes(location.pathname) ? activeClass : normalClass
              }`}
            >
              Projects
              <ChevronDown size={14} className={`transition-transform duration-200 ${openBrowse ? "rotate-180" : ""}`} />
            </button>

            {openBrowse && (
              <div className="absolute top-full right-0 mt-4 w-56 bg-white border border-slate-100 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] py-2 animate-slideUp origin-top-right">
                {[
                  { label: "By Domain", path: "/by-domain", icon: <Briefcase size={16}/> },
                  { label: "By Degree", path: "/by-degree", icon: <BookOpen size={16}/> },
                  { label: "By Technology", path: "/by-technology", icon: <Code size={16}/> },
                ].map((item) => (
                  <button
                    key={item.path}
                    onClick={() => handleNavigate(item.path)}
                    className="w-full flex items-center gap-3 px-5 py-3 hover:bg-blue-50 hover:text-blue-600 text-slate-600 text-sm font-medium transition-colors"
                  >
                    <span className="text-slate-400">{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RESOURCES DROPDOWN (NEW) */}
          <div className="relative" ref={resourcesRef}>
            <button
              onClick={() => {
                setOpenResources(!openResources);
                setOpenBrowse(false);
              }}
              className={`flex items-center gap-1 focus:outline-none ${
                ['/cheatsheet', '/ats-resume'].includes(location.pathname) ? activeClass : normalClass
              }`}
            >
              Resources
              <span className="flex h-2 w-2 relative -top-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <ChevronDown size={14} className={`transition-transform duration-200 ${openResources ? "rotate-180" : ""}`} />
            </button>

            {openResources && (
              <div className="absolute top-full right-0 mt-4 w-64 bg-white border border-slate-100 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] py-3 animate-slideUp origin-top-right">
                
                <div className="px-5 pb-2 mb-2 border-b border-slate-50">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Student Tools</p>
                </div>

                <button
                  onClick={() => handleNavigate("/cheatsheet")}
                  className="w-full flex items-start gap-3 px-5 py-2.5 hover:bg-slate-50 text-left transition-colors"
                >
                  <div className="bg-blue-50 text-blue-600 p-2 rounded-lg">
                    <Code size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">CheatSheets</p>
                    <p className="text-xs text-slate-500">Quick syntax references</p>
                  </div>
                </button>

                <button
                  onClick={() => handleNavigate("/ats-resume")}
                  className="w-full flex items-start gap-3 px-5 py-2.5 hover:bg-slate-50 text-left transition-colors"
                >
                  <div className="bg-emerald-50 text-emerald-600 p-2 rounded-lg">
                    <FileText size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">ATS Friendly Resume</p>
                    <p className="text-xs text-slate-500">Templates & Builder</p>
                  </div>
                </button>

                <button
                  onClick={() => {}} // Placeholder
                  className="w-full flex items-start gap-3 px-5 py-2.5 hover:bg-slate-50 text-left transition-colors opacity-70 cursor-not-allowed"
                >
                  <div className="bg-indigo-50 text-indigo-600 p-2 rounded-lg">
                    <Map size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Tech Roadmaps</p>
                    <p className="text-xs text-slate-500">Coming Soon</p>
                  </div>
                </button>

              </div>
            )}
          </div>

          <Link to="/aboutus" className={isActive("/aboutus") ? activeClass : normalClass}>
            About
          </Link>
        </div>

        {/* AUTH ACTIONS */}
        <div className="hidden md:flex items-center gap-4">
          {!userToken ? (
            <>
              <Link
                to="/LogIn"
                className="text-slate-600 hover:text-blue-600 font-semibold text-sm transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-600 transition-all duration-300 shadow-md shadow-slate-200 active:scale-95 hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-4 border-l border-slate-200 pl-4">
              <Link 
                to="/profile" 
                className="flex items-center gap-2 hover:bg-slate-50 p-1.5 rounded-xl transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm shadow-sm border border-blue-200/50">
                  {displayName.charAt(0)}
                </div>
                <span className="text-slate-700 text-sm font-medium pr-1">
                  {displayName}
                </span>
              </Link>
              <button
                onClick={logout}
                className="text-red-500 hover:text-red-700 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="md:hidden text-slate-600 hover:text-slate-900 focus:outline-none bg-slate-50 p-2 rounded-lg"
        >
          {mobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      </nav>

      {/* MOBILE MENU FULL SCREEN OVERLAY */}
      <div
        className={`fixed inset-0 bg-white z-40 transform transition-transform duration-300 ease-in-out pt-20 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        } md:hidden overflow-y-auto pb-20`}
      >
        <div className="px-6 py-8 space-y-2">
          
          <button onClick={() => handleNavigate("/")} className={`block w-full text-left py-3 text-lg border-b border-slate-100 ${isActive("/") ? activeClass : "text-slate-700"}`}>
            Home
          </button>
          <button onClick={() => handleNavigate("/aboutus")} className={`block w-full text-left py-3 text-lg border-b border-slate-100 ${isActive("/aboutus") ? activeClass : "text-slate-700"}`}>
            About Us
          </button>

          <div className="py-4 border-b border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Projects</p>
            <div className="space-y-3 pl-4">
              <button onClick={() => handleNavigate("/by-domain")} className="block w-full text-left text-slate-700 hover:text-blue-600">By Domain</button>
              <button onClick={() => handleNavigate("/by-degree")} className="block w-full text-left text-slate-700 hover:text-blue-600">By Degree</button>
              <button onClick={() => handleNavigate("/by-technology")} className="block w-full text-left text-slate-700 hover:text-blue-600">By Technology</button>
            </div>
          </div>

          <div className="py-4 border-b border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Student Resources</p>
            <div className="space-y-3 pl-4">
              <button onClick={() => handleNavigate("/cheatsheet")} className="block w-full text-left text-slate-700 hover:text-blue-600">CheatSheets</button>
              <button onClick={() => handleNavigate("/ats-resume")} className="block w-full text-left text-slate-700 hover:text-blue-600">ATS Friendly Resume</button>
              <span className="block w-full text-left text-slate-400">Tech Roadmaps (Coming Soon)</span>
            </div>
          </div>

          <div className="pt-8 space-y-4">
            {!userToken ? (
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => handleNavigate("/LogIn")}
                  className="w-full text-center py-3 border border-slate-200 rounded-xl font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Sign In
                </button>
                <button
                  onClick={() => handleNavigate("/signup")}
                  className="w-full text-center py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-blue-600"
                >
                  Get Started
                </button>
              </div>
            ) : (
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <p className="text-sm text-slate-500 mb-1">Signed in as</p>
                <p className="font-bold text-slate-900 text-lg mb-4">{displayName}</p>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => { handleNavigate("/profile"); setMobileMenu(false); }}
                    className="w-full text-center py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-100 transition-colors shadow-sm"
                  >
                    View Profile
                  </button>
                  <button
                    onClick={() => { logout(); setMobileMenu(false); }}
                    className="w-full text-center py-2.5 bg-red-100 text-red-600 rounded-xl font-semibold hover:bg-red-200 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  );
};

export default NavBar;