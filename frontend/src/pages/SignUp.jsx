import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Calendar, Phone, Lock, ArrowRight, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function SignUp() {
  const navigate = useNavigate();
  const { LogIn } = useAuth();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dob: "",
    mobile: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.dob ||
      !formData.mobile ||
      !formData.password
    ) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:8000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      LogIn(data.token, data.user);
      navigate("/");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-layout min-h-screen flex bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* LEFT PANEL */}
      <div className="auth-aside hidden lg:flex lg:w-[45%] bg-slate-900 items-center justify-center p-16 relative">

        <div className="relative z-10 max-w-lg">
          <Link to="/" className="mb-16 inline-block opacity-90 hover:opacity-100 transition-opacity">
            <img
              src="/Images/Left_logo.png"
              alt="Shiksha Source Logo"
              className="w-40 h-auto object-contain"
            />
          </Link>
          
          <p className="text-4xl md:text-5xl font-semibold text-white tracking-tight leading-tight mb-8">
            Start your journey with Shiksha Source.
          </p>
          
          <p className="text-slate-300 text-lg leading-relaxed mb-12">
            Create an account to manage your profile and explore project guidance.
          </p>
          
          <ul className="space-y-4 text-slate-300">
            <li className="flex items-center gap-3">
              <CheckCircle2 size={20} className="text-blue-500" />
              <span>Step-by-step guidance</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 size={20} className="text-blue-500" />
              <span>Viva & Interview preparation</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 size={20} className="text-blue-500" />
              <span>Beginner friendly architecture</span>
            </li>
          </ul>
        </div>
      </div>

      {/* RIGHT PANEL - FORM */}
      <div className="auth-panel w-full lg:w-[55%] flex flex-col items-center justify-center p-5 sm:p-12 relative bg-slate-50 lg:border-l border-slate-200 overflow-y-auto">
        
        <div className="ui-card auth-card w-full max-w-[530px] my-auto">
          
          <div className="mb-8 text-center lg:text-left">
            {/* Mobile logo only */}
            <div className="lg:hidden flex justify-center mb-8">
              <Link to="/">
                <img src="/Images/Header_Logo.png" alt="Shiksha Source home" width="298" height="56" className="w-40 h-auto" />
              </Link>
            </div>
            
            <h1 className="text-3xl font-semibold text-slate-900 tracking-tight mb-2">
              Create your account
            </h1>
            <p className="text-slate-500 text-lg">
              Get personalized project guidance in minutes.
            </p>
          </div>

          {error && (
            <div role="alert" className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex items-center justify-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="signup-firstName" className="block text-sm font-medium text-slate-700 mb-1.5">First Name</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                  </div>
                  <input id="signup-firstName" autoComplete="given-name"
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none transition-colors text-slate-900 placeholder-slate-400"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="signup-lastName" className="block text-sm font-medium text-slate-700 mb-1.5">Last Name</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                  </div>
                  <input id="signup-lastName" autoComplete="family-name"
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none transition-colors text-slate-900 placeholder-slate-400"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                </div>
                <input id="signup-email" autoComplete="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none transition-colors text-slate-900 placeholder-slate-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="signup-dob" className="block text-sm font-medium text-slate-700 mb-1.5">Date of Birth</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                  </div>
                  <input id="signup-dob" autoComplete="bday"
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none transition-colors text-slate-900 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="signup-mobile" className="block text-sm font-medium text-slate-700 mb-1.5">Mobile Number</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                  </div>
                  <input id="signup-mobile" autoComplete="tel"
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none transition-colors text-slate-900 placeholder-slate-400"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="signup-password" className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                </div>
                <input id="signup-password" autoComplete="new-password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none transition-colors text-slate-900 placeholder-slate-400"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="ui-button w-full disabled:opacity-70 disabled:cursor-not-allowed mt-4"
            >
              {loading ? "Creating account..." : "Create Account"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="text-center mt-8 text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-semibold hover:text-blue-700 hover:underline transition"
            >
              Sign In
            </Link>
          </p>
          
        </div>
      </div>
    </main>
  );
}