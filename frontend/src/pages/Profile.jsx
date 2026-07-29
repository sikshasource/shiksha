import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { User, Mail, Shield, BookOpen, Clock, Settings, Edit3 } from "lucide-react";

export default function Profile() {
  const { user, userToken, logout } = useAuth();
  const navigate = useNavigate();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!userToken) {
      navigate("/LogIn");
    }
  }, [userToken, navigate]);

  if (!userToken || !user) return null;

  const formatName = (name) => name ? name.charAt(0).toUpperCase() + name.slice(1) : "";

  const firstName = user.firstName || formatName(user.name?.split(" ")[0]) || "Student";
  const lastName = user.lastName || formatName(user.name?.split(" ").slice(1).join(" ")) || "";
  const fullName = `${firstName} ${lastName}`.trim();
  const email = user.email || "No email provided";
  const role = user.role === "admin" ? "Administrator" : "Student";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <NavBar />

      <main className="flex-grow pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        {/* Header Section */}
        <div className="mb-10 animate-slideUp">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            My Profile
          </h1>
          <p className="text-slate-500">Manage your account details and preferences.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left Column: ID Card style */}
          <div className="md:col-span-1 space-y-6 animate-fadeIn">
            {/* Main Profile Card */}
            <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-blue-600 to-indigo-700"></div>
              
              <div className="relative mt-8 mb-4">
                <div className="w-28 h-28 rounded-full bg-white p-1.5 shadow-xl">
                  <div className="w-full h-full rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-4xl font-bold">
                    {firstName.charAt(0)}
                  </div>
                </div>
                <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg border border-slate-100 text-slate-600 hover:text-blue-600 transition-colors">
                  <Edit3 size={16} />
                </button>
              </div>

              <h2 className="text-xl font-bold text-slate-900">{fullName}</h2>
              <p className="text-sm text-slate-500 font-medium mb-4">{role}</p>
              
              <div className="w-full py-3 bg-blue-50 text-blue-700 rounded-xl text-sm font-semibold border border-blue-100/50">
                Premium Member
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Settings</h3>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors text-left font-medium">
                  <Settings size={18} className="text-slate-400" />
                  Account Preferences
                </button>
                <button 
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-red-600 hover:bg-red-50 transition-colors text-left font-medium"
                >
                  <Shield size={18} className="text-red-400" />
                  Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="md:col-span-2 space-y-6 animate-slideUp" style={{ animationDelay: '100ms' }}>
            
            {/* Essential Details */}
            <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-slate-900">Personal Information</h3>
                <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                  Edit Details
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
                <div>
                  <p className="text-sm font-semibold text-slate-400 mb-1 flex items-center gap-2">
                    <User size={14} /> First Name
                  </p>
                  <p className="text-slate-900 font-medium text-lg">{firstName}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-400 mb-1 flex items-center gap-2">
                    <User size={14} /> Last Name
                  </p>
                  <p className="text-slate-900 font-medium text-lg">{lastName || "-"}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-sm font-semibold text-slate-400 mb-1 flex items-center gap-2">
                    <Mail size={14} /> Email Address
                  </p>
                  <p className="text-slate-900 font-medium text-lg">{email}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-400 mb-1 flex items-center gap-2">
                    <Shield size={14} /> Account Role
                  </p>
                  <p className="text-slate-900 font-medium text-lg capitalize">{role}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-400 mb-1 flex items-center gap-2">
                    <Clock size={14} /> Member Since
                  </p>
                  <p className="text-slate-900 font-medium text-lg">2026</p>
                </div>
              </div>
            </div>

            {/* Academic / Projects Activity Placeholder */}
            <div className="bg-slate-900 rounded-3xl p-8 shadow-xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-[80px] opacity-20 -z-10"></div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                  <BookOpen className="text-blue-400" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">My Projects & Learning</h3>
                  <p className="text-slate-400 text-sm">Track your final year projects</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center backdrop-blur-sm">
                <p className="text-slate-300 mb-4">You haven't added any active projects yet.</p>
                <button 
                  onClick={() => navigate('/by-domain')}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                >
                  Browse Projects
                </button>
              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
