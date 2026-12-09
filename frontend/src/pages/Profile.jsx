import Dialog from "../components/ui/Dialog";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { 
  User, Mail, Shield, BookOpen, Clock, Settings, Edit3, Phone, 
  Calendar, GraduationCap, CheckCircle2, Lock, Bell, Star, 
  Trash2, ExternalLink, X, Save, Camera, Sparkles, Eye, EyeOff, Check, ArrowRight
} from "lucide-react";

// Preset Avatar Color Schemes
const AVATAR_THEMES = [
  { id: "blue", label: "Electric Blue", bg: "from-blue-600 to-indigo-600", text: "text-blue-600", lightBg: "bg-blue-100" },
  { id: "purple", label: "Royal Purple", bg: "from-purple-600 to-indigo-700", text: "text-purple-600", lightBg: "bg-purple-100" },
  { id: "emerald", label: "Emerald Ocean", bg: "from-emerald-500 to-teal-700", text: "text-emerald-600", lightBg: "bg-emerald-100" },
  { id: "sunset", label: "Sunset Glow", bg: "from-amber-500 to-rose-600", text: "text-rose-600", lightBg: "bg-rose-100" },
  { id: "cyan", label: "Cyan Breeze", bg: "from-cyan-500 to-blue-600", text: "text-cyan-600", lightBg: "bg-cyan-100" },
];

export default function Profile() {
  const { user, userToken, logout, updateUser } = useAuth();
  const navigate = useNavigate();

  // Navigation tab state: 'personal' | 'projects' | 'preferences' | 'security'
  const [activeTab, setActiveTab] = useState("personal");

  // Toast notification state
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  // Modals state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);

  // Edit details form state
  const [editForm, setEditForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    dob: "",
    degree: "",
    bio: "",
  });

  // Avatar theme state
  const [avatarTheme, setAvatarTheme] = useState("blue");

  // Preferences state
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    projectAlerts: true,
    newsletter: false,
    publicProfile: true,
  });

  // Security / Password form state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPasswords, setShowPasswords] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  // Projects list state
  const [savedProjects, setSavedProjects] = useState([]);
  const [projectFilter, setProjectFilter] = useState("all");

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!userToken) {
      navigate("/LogIn");
    }
  }, [userToken, navigate]);

  // Load user data into edit form & load saved projects
  useEffect(() => {
    if (user) {
      const formatName = (name) => name ? name.charAt(0).toUpperCase() + name.slice(1) : "";
      
      setEditForm({
        firstName: user.firstName || formatName(user.name?.split(" ")[0]) || "Student",
        lastName: user.lastName || formatName(user.name?.split(" ").slice(1).join(" ")) || "",
        email: user.email || "",
        mobile: user.mobile || user.phone || "+91 98765 43210",
        dob: user.dob || "2002-05-15",
        degree: user.degree || "B.Tech Computer Science & Engineering",
        bio: user.bio || "Passionate software engineering student building web apps and AI solutions.",
      });

      if (user.avatarTheme) {
        setAvatarTheme(user.avatarTheme);
      }

      if (user.preferences) {
        setPreferences((prev) => ({ ...prev, ...user.preferences }));
      }
    }

    // Preserve saved records. A new account starts with an empty list.
    try {
      const storedProjects = JSON.parse(localStorage.getItem("saved_projects") ?? "[]");
      setSavedProjects(Array.isArray(storedProjects) ? storedProjects : []);
    } catch {
      setSavedProjects([]);
    }
  }, [user]);

  if (!userToken || !user) return null;

  const showToastNotification = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "success" });
    }, 3500);
  };

  const formatName = (name) => name ? name.charAt(0).toUpperCase() + name.slice(1) : "";
  const firstName = user.firstName || formatName(user.name?.split(" ")[0]) || "Student";
  const lastName = user.lastName || formatName(user.name?.split(" ").slice(1).join(" ")) || "";
  const fullName = `${firstName} ${lastName}`.trim();
  const email = user.email || "No email provided";
  const role = user.role === "admin" ? "Administrator" : "Student";

  const selectedThemeObj = AVATAR_THEMES.find((t) => t.id === avatarTheme) || AVATAR_THEMES[0];

  // Handler: Save Personal Details
  const handleSaveDetails = (e) => {
    e.preventDefault();
    if (!editForm.firstName.trim()) {
      showToastNotification("First name is required", "error");
      return;
    }

    updateUser({
      firstName: editForm.firstName.trim(),
      lastName: editForm.lastName.trim(),
      email: editForm.email.trim(),
      mobile: editForm.mobile.trim(),
      phone: editForm.mobile.trim(),
      dob: editForm.dob,
      degree: editForm.degree.trim(),
      bio: editForm.bio.trim(),
    });

    setIsEditModalOpen(false);
    showToastNotification("Profile details updated successfully!");
  };

  // Handler: Update Avatar Theme
  const handleSelectAvatarTheme = (themeId) => {
    setAvatarTheme(themeId);
    updateUser({ avatarTheme: themeId });
    setIsAvatarModalOpen(false);
    showToastNotification("Profile theme updated!");
  };

  // Handler: Toggle Preferences
  const handleTogglePreference = (key) => {
    const updated = { ...preferences, [key]: !preferences[key] };
    setPreferences(updated);
    updateUser({ preferences: updated });
    showToastNotification("Preferences saved successfully!");
  };

  // Handler: Password Change
  const handlePasswordChange = (e) => {
    e.preventDefault();
    setPasswordError("");

    if (!passwordForm.currentPassword) {
      setPasswordError("Please enter your current password.");
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters long.");
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    // Simulate password update
    setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    showToastNotification("Password changed successfully!");
  };

  // Handler: Remove Saved Project
  const handleRemoveProject = (id) => {
    const updated = savedProjects.filter((p) => p.id !== id);
    setSavedProjects(updated);
    localStorage.setItem("saved_projects", JSON.stringify(updated));
    showToastNotification("Project removed from your profile");
  };

  // Filtered projects
  const filteredProjects = savedProjects.filter((p) => {
    if (projectFilter === "all") return true;
    return p.status === projectFilter;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-800 relative">
      <NavBar />

      {/* Floating Toast Notification */}
      {toast.show && (
        <div className="fixed top-20 right-4 z-50 animate-slideDown flex items-center gap-3 px-5 py-3.5 bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 max-w-sm">
          {toast.type === "success" ? (
            <div className="p-1 bg-emerald-100 text-emerald-600 rounded-full">
              <CheckCircle2 size={20} />
            </div>
          ) : (
            <div className="p-1 bg-rose-100 text-rose-600 rounded-full">
              <X size={20} />
            </div>
          )}
          <p className="text-sm font-semibold">{toast.message}</p>
        </div>
      )}

      <main id="main-content" tabIndex={-1} className="flex-grow pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        
        {/* Profile Header Greeting Banner - Light Bright Blue Gradient */}
        <div className="mb-8 p-6 sm:p-8 rounded-2xl bg-slate-900 text-white relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="relative z-10 min-w-0">
            <span className="px-3 py-1 bg-white/20 text-white text-xs font-bold uppercase tracking-wider rounded-full backdrop-blur-md border border-white/20 inline-block mb-3">
              Account overview
            </span>
            <h1 className="break-words text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Welcome back, {firstName}
            </h1>
            <p className="text-blue-100 text-sm sm:text-base mt-1 max-w-xl">
              Manage your profile details, explore your saved projects, and configure account security settings.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-3 self-stretch md:self-auto justify-end">
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-blue-700 hover:bg-blue-50 text-sm font-bold rounded-xl transition-colors active:scale-[.985] shadow-md"
            >
              <Edit3 size={16} />
              Edit Profile
            </button>
            <button
              onClick={logout}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-rose-500 hover:bg-rose-600 text-white text-sm font-bold rounded-xl transition-colors active:scale-[.985] shadow-md"
              title="Sign Out"
            >
              <Shield size={16} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Column Sidebar: ID Card & Navigation */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Main ID Card */}
            <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col items-center text-center relative overflow-hidden">
              <div className={`absolute top-0 left-0 w-full h-24 bg-gradient-to-r ${selectedThemeObj.bg}`}></div>
              
              <div className="relative mt-8 mb-3">
                <div className="w-24 h-24 rounded-full bg-white p-1 shadow-xl">
                  <div className={`w-full h-full rounded-full bg-gradient-to-tr ${selectedThemeObj.bg} flex items-center justify-center text-white text-3xl font-bold uppercase shadow-inner`}>
                    {firstName.charAt(0)}
                  </div>
                </div>
                <button 
                  onClick={() => setIsAvatarModalOpen(true)}
                  className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg border border-slate-200 text-slate-700 hover:text-blue-600 hover:scale-110 transition-all"
                  title="Customize Avatar Theme"
                >
                  <Camera size={14} />
                </button>
              </div>

              <h2 className="text-xl font-bold text-slate-900">{fullName}</h2>
              <p className="text-xs text-slate-500 font-medium mb-3">{email}</p>

              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold border border-blue-100 flex items-center gap-1">
                  <Sparkles size={12} className="text-blue-500" />
                  {role}
                </span>
                <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold border border-emerald-100">
                  Verified
                </span>
              </div>

              {/* Status Stats */}
              <div className="w-full grid grid-cols-2 gap-2 pt-4 border-t border-slate-100 text-left">
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <p className="text-xs text-slate-400 font-medium">Projects</p>
                  <p className="text-lg font-bold text-slate-900">{savedProjects.length}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <p className="text-xs text-slate-400 font-medium">Status</p>
                  <p className="text-sm font-bold text-blue-600">Active</p>
                </div>
              </div>
            </div>

            {/* Navigation Tabs List */}
            <div className="bg-white rounded-3xl p-3 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 space-y-1">
              {[
                { id: "personal", label: "Personal Info", icon: <User size={18} /> },
                { id: "projects", label: "My Projects", icon: <BookOpen size={18} />, badge: savedProjects.length },
                { id: "preferences", label: "Preferences", icon: <Settings size={18} /> },
                { id: "security", label: "Security & Login", icon: <Lock size={18} /> },
              ].map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl font-bold text-sm transition-all duration-200 text-left ${
                      isSelected
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/25"
                        : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={isSelected ? "text-white" : "text-slate-400"}>{tab.icon}</span>
                      {tab.label}
                    </div>
                    {tab.badge !== undefined && (
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                        isSelected ? "bg-white/25 text-white" : "bg-slate-100 text-slate-600"
                      }`}>
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Tab Content Panels */}
          <div className="lg:col-span-3">

            {/* TAB 1: PERSONAL INFORMATION */}
            {activeTab === "personal" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-100 gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Personal Information</h3>
                      <p className="text-xs text-slate-400 mt-0.5">Your official account and contact details</p>
                    </div>
                    <button
                      onClick={() => setIsEditModalOpen(true)}
                      className="flex items-center gap-2 text-sm font-semibold px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl transition-colors self-start sm:self-auto"
                    >
                      <Edit3 size={15} />
                      Edit Details
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-2">
                        <User size={14} className="text-blue-500" /> First Name
                      </p>
                      <p className="text-slate-900 font-semibold text-base sm:text-lg">{firstName}</p>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-2">
                        <User size={14} className="text-blue-500" /> Last Name
                      </p>
                      <p className="text-slate-900 font-semibold text-base sm:text-lg">{lastName || "-"}</p>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-2">
                        <Mail size={14} className="text-blue-500" /> Email Address
                      </p>
                      <p className="text-slate-900 font-semibold text-base sm:text-lg break-all">{email}</p>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-2">
                        <Phone size={14} className="text-blue-500" /> Mobile Number
                      </p>
                      <p className="text-slate-900 font-semibold text-base sm:text-lg">{editForm.mobile || "Not specified"}</p>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-2">
                        <Calendar size={14} className="text-blue-500" /> Date of Birth
                      </p>
                      <p className="text-slate-900 font-semibold text-base sm:text-lg">{editForm.dob || "15 May 2002"}</p>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-2">
                        <GraduationCap size={14} className="text-blue-500" /> Degree & Branch
                      </p>
                      <p className="text-slate-900 font-semibold text-base sm:text-lg">{editForm.degree || "Computer Science"}</p>
                    </div>

                    <div className="sm:col-span-2 pt-2 border-t border-slate-100">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-2">
                        <BookOpen size={14} className="text-blue-500" /> Professional Bio
                      </p>
                      <p className="text-slate-600 font-medium leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        {editForm.bio}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: MY PROJECTS */}
            {activeTab === "projects" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Saved & Active Projects</h3>
                      <p className="text-xs text-slate-400 mt-0.5">Track your final year projects and saved ideas</p>
                    </div>
                    <button
                      onClick={() => navigate("/by-domain")}
                      className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl transition-all shadow-md shadow-blue-600/20 active:scale-95 self-start sm:self-auto"
                    >
                      Explore Projects <ArrowRight size={16} />
                    </button>
                  </div>

                  {/* Project Filters */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-4 no-scrollbar">
                    {[
                      { id: "all", label: "All Projects" },
                      { id: "in_progress", label: "In Progress" },
                      { id: "completed", label: "Completed" },
                      { id: "bookmarked", label: "Bookmarked" },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setProjectFilter(f.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                          projectFilter === f.id
                            ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  {filteredProjects.length === 0 ? (
                    <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200 p-8">
                      <BookOpen size={40} className="mx-auto text-slate-300 mb-3" />
                      <p className="text-slate-700 font-bold text-base mb-1">No projects found</p>
                      <p className="text-slate-400 text-xs mb-4">You haven't saved any projects under this filter yet.</p>
                      <button
                        onClick={() => navigate("/by-domain")}
                        className="px-5 py-2 bg-blue-600 text-white rounded-xl font-semibold text-xs hover:bg-blue-700 transition-colors"
                      >
                        Browse Project Catalog
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredProjects.map((proj) => (
                        <div
                          key={proj.id}
                          className="p-5 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-md border border-slate-100 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                        >
                          <div className="space-y-2 flex-grow">
                            <div className="flex items-center gap-2">
                              <span className="px-2.5 py-0.5 bg-blue-100 text-blue-700 font-semibold text-[11px] rounded-md">
                                {proj.domain}
                              </span>
                              <span className={`px-2 py-0.5 font-bold text-[10px] rounded-md uppercase tracking-wider ${
                                proj.status === "completed" 
                                  ? "bg-emerald-100 text-emerald-700"
                                  : proj.status === "in_progress"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-purple-100 text-purple-700"
                              }`}>
                                {proj.status.replace("_", " ")}
                              </span>
                            </div>

                            <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                              {proj.title}
                            </h4>

                            <p className="text-xs text-slate-500 font-medium">
                              <span className="font-semibold text-slate-600">Tech:</span> {proj.technology}
                            </p>

                            {/* Progress bar */}
                            <div className="w-full max-w-md bg-slate-200 rounded-full h-2 mt-2">
                              <div
                                className={`h-2 rounded-full transition-all duration-500 ${
                                  proj.status === "completed" ? "bg-emerald-500" : "bg-blue-600"
                                }`}
                                style={{ width: `${proj.progress}%` }}
                              ></div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 self-end sm:self-center">
                            <button
                              onClick={() => navigate("/by-domain")}
                              className="p-2.5 bg-white text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl border border-slate-200 transition-colors"
                              title="View Project Details"
                            >
                              <ExternalLink size={16} />
                            </button>
                            <button
                              onClick={() => handleRemoveProject(proj.id)}
                              className="p-2.5 bg-white text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl border border-slate-200 transition-colors"
                              title="Remove Project"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: PREFERENCES */}
            {activeTab === "preferences" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                  <div className="pb-6 mb-6 border-b border-slate-100">
                    <h3 className="text-xl font-bold text-slate-900">Account Preferences</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Control your email notifications and site experience</p>
                  </div>

                  <div className="space-y-6">
                    {[
                      {
                        key: "emailNotifications",
                        title: "Email Notifications",
                        desc: "Receive email alerts about project submission deadlines and updates.",
                        icon: <Bell size={20} className="text-blue-500" />
                      },
                      {
                        key: "projectAlerts",
                        title: "New Project Announcements",
                        desc: "Get notified when new final year project source codes are uploaded.",
                        icon: <Sparkles size={20} className="text-amber-500" />
                      },
                      {
                        key: "newsletter",
                        title: "Weekly Tech Newsletter",
                        desc: "Subscribed to technology insights, cheat sheets, and roadmap articles.",
                        icon: <Mail size={20} className="text-emerald-500" />
                      },
                      {
                        key: "publicProfile",
                        title: "Public Profile Visibility",
                        desc: "Allow employers or project mentors to view your completed project achievements.",
                        icon: <User size={20} className="text-indigo-500" />
                      },
                    ].map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all"
                      >
                        <div className="flex items-start gap-4 pr-4">
                          <div className="p-2.5 bg-white rounded-xl border border-slate-100 shadow-sm">
                            {item.icon}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                            <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                          </div>
                        </div>

                        {/* Custom Toggle Switch */}
                        <button
                          type="button"
                          onClick={() => handleTogglePreference(item.key)}
                          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                            preferences[item.key] ? "bg-blue-600" : "bg-slate-300"
                          }`}
                        >
                          <span
                            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                              preferences[item.key] ? "translate-x-5" : "translate-x-0"
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: SECURITY & PASSWORD */}
            {activeTab === "security" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                  <div className="pb-6 mb-6 border-b border-slate-100">
                    <h3 className="text-xl font-bold text-slate-900">Security & Password</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Update your password and view account security</p>
                  </div>

                  <form onSubmit={handlePasswordChange} className="space-y-5 max-w-xl">
                    {passwordError && (
                      <div className="p-4 bg-rose-50 text-rose-700 text-xs font-semibold rounded-2xl border border-rose-200 flex items-center gap-2">
                        <X size={16} />
                        {passwordError}
                      </div>
                    )}

                    <div>
                      <label htmlFor="profile-passwordForm-currentPassword" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                        Current Password
                      </label>
                      <div className="relative">
                        <input id="profile-passwordForm-currentPassword"
                          type={showPasswords ? "text" : "password"}
                          value={passwordForm.currentPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm font-medium pr-12"
                          placeholder="••••••••"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPasswords(!showPasswords)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPasswords ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="profile-passwordForm-newPassword" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                        New Password
                      </label>
                      <input id="profile-passwordForm-newPassword"
                        type={showPasswords ? "text" : "password"}
                        value={passwordForm.newPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm font-medium"
                        placeholder="At least 6 characters"
                      />
                    </div>

                    <div>
                      <label htmlFor="profile-passwordForm-confirmPassword" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                        Confirm New Password
                      </label>
                      <input id="profile-passwordForm-confirmPassword"
                        type={showPasswords ? "text" : "password"}
                        value={passwordForm.confirmPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm font-medium"
                        placeholder="Re-enter new password"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-2xl transition-all shadow-md shadow-blue-600/20 active:scale-95 flex items-center justify-center gap-2"
                    >
                      <Lock size={16} />
                      Update Password
                    </button>
                  </form>
                </div>
              </div>
            )}

          </div>

        </div>
      </main>

      {/* MODAL 1: EDIT PERSONAL DETAILS */}
      <Dialog open={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} aria-labelledby="profile-edit-title" className="max-w-lg">
        <div className="p-4 sm:p-8">
            <button
              type="button" aria-label="Close dialog"
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X size={20} />
            </button>

            <h2 id="profile-edit-title" className="pr-10 text-xl font-bold text-slate-900 mb-1">Edit Personal Details</h2>
            <p className="text-xs text-slate-400 mb-6">Update your name, contact information and academic background</p>

            <form onSubmit={handleSaveDetails} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="profile-editForm-firstName" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    First Name *
                  </label>
                  <input id="profile-editForm-firstName"
                    type="text"
                    required
                    value={editForm.firstName}
                    onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label htmlFor="profile-editForm-lastName" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Last Name
                  </label>
                  <input id="profile-editForm-lastName"
                    type="text"
                    value={editForm.lastName}
                    onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm font-semibold"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="profile-editForm-email" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Email Address
                </label>
                <input id="profile-editForm-email"
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="profile-editForm-mobile" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Mobile Number
                  </label>
                  <input id="profile-editForm-mobile"
                    type="text"
                    value={editForm.mobile}
                    onChange={(e) => setEditForm({ ...editForm, mobile: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label htmlFor="profile-editForm-dob" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Date of Birth
                  </label>
                  <input id="profile-editForm-dob"
                    type="date"
                    value={editForm.dob}
                    onChange={(e) => setEditForm({ ...editForm, dob: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm font-semibold"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="profile-editForm-degree" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Degree & Branch
                </label>
                <input id="profile-editForm-degree"
                  type="text"
                  value={editForm.degree}
                  onChange={(e) => setEditForm({ ...editForm, degree: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm font-semibold"
                />
              </div>

              <div>
                <label htmlFor="profile-editForm-bio" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Professional Bio
                </label>
                <textarea id="profile-editForm-bio"
                  rows={3}
                  value={editForm.bio}
                  onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm font-medium"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl text-sm font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-blue-600/20 active:scale-95 flex items-center gap-2"
                >
                  <Save size={16} />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
      </Dialog>

      {/* MODAL 2: AVATAR THEME CUSTOMIZER */}
      <Dialog open={isAvatarModalOpen} onClose={() => setIsAvatarModalOpen(false)} aria-labelledby="profile-avatar-title" className="max-w-md">
        <div className="p-4 sm:p-8">
            <button
              type="button" aria-label="Close dialog"
              onClick={() => setIsAvatarModalOpen(false)}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X size={20} />
            </button>

            <h2 id="profile-avatar-title" className="pr-10 text-xl font-bold text-slate-900 mb-1">Profile Badge Style</h2>
            <p className="text-xs text-slate-400 mb-6">Choose a vibrant avatar gradient style for your profile card</p>

            <div className="grid grid-cols-1 gap-3 mb-6">
              {AVATAR_THEMES.map((theme) => {
                const isSelected = avatarTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectAvatarTheme(theme.id)}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all text-left ${
                      isSelected
                        ? "border-blue-600 bg-blue-50/50 shadow-sm"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${theme.bg} flex items-center justify-center text-white font-bold text-base shadow-sm`}>
                        {firstName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{theme.label}</p>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="p-1 bg-blue-600 text-white rounded-full">
                        <Check size={14} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
      </Dialog>

      <Footer />
    </div>
  );
}
