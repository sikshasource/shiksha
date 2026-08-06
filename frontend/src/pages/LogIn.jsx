import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import { Mail, Lock, ArrowRight, CheckCircle2 } from "lucide-react";

export default function LogIn() {
  const navigate = useNavigate();
  const { LogIn } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:8000/api/auth/LogIn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      LogIn(data.token, data.user);
      navigate("/");

    } catch (err) {
      setError(err.message || "Log in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogIn = async () => {
    try {
      setError("");

      const result = await signInWithPopup(auth, provider);
      const token = await result.user.getIdToken();

      const googleUser = {
        id: result.user.uid,
        firstName: result.user.displayName ? result.user.displayName.split(" ")[0] : "",
        lastName: result.user.displayName ? result.user.displayName.split(" ").slice(1).join(" ") : "",
        email: result.user.email,
        role: "user",
      };

      LogIn(token, googleUser);
      navigate("/");
    } catch (error) {
      console.error(error);
      setError(error.message || "Google Login failed");
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* LEFT PANEL */}
      <div className="hidden lg:flex lg:w-[45%] bg-slate-900 items-center justify-center p-16 relative">
        {/* Subtle grid background */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none invert" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>

        <div className="relative z-10 max-w-lg">
          <Link to="/" className="mb-16 inline-block opacity-90 hover:opacity-100 transition-opacity">
            <img
              src="/Images/Left_logo.png"
              alt="Shiksha Source Logo"
              className="w-40 h-auto object-contain"
            />
          </Link>
          
          <h1 className="text-4xl md:text-5xl font-semibold text-white tracking-tight leading-tight mb-8">
            Access your academic workspace.
          </h1>
          
          <p className="text-slate-400 text-lg leading-relaxed mb-12">
            Log in to manage your project codebase, read documentation, and get continuous mentorship throughout your final year.
          </p>
          
          <ul className="space-y-4 text-slate-300">
            <li className="flex items-center gap-3">
              <CheckCircle2 size={20} className="text-blue-500" />
              <span>Full source code access</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 size={20} className="text-blue-500" />
              <span>IEEE compliant documentation</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 size={20} className="text-blue-500" />
              <span>Priority mentor support</span>
            </li>
          </ul>
        </div>
      </div>

      {/* RIGHT PANEL - FORM */}
      <div className="w-full lg:w-[55%] flex flex-col items-center justify-center p-6 sm:p-12 relative bg-white border-l border-slate-200 shadow-[-10px_0_30px_rgba(0,0,0,0.02)]">
        
        <div className="w-full max-w-[420px]">
          
          <div className="mb-10 text-center lg:text-left">
            {/* Mobile logo only */}
            <div className="lg:hidden flex justify-center mb-8">
              <Link to="/">
                <img src="/Images/dark.png" alt="Logo" className="h-10 w-auto" />
              </Link>
            </div>
            
            <h2 className="text-3xl font-semibold text-slate-900 tracking-tight mb-2">
              Log in to your account
            </h2>
            <p className="text-slate-500 text-lg">
              Welcome back to Shiksha Source.
            </p>
          </div>

          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex items-center justify-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none transition-all text-slate-900 placeholder-slate-400"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-slate-700">
                  Password
                </label>
                <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline transition">
                  Forgot password?
                </a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none transition-all text-slate-900 placeholder-slate-400"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-lg font-medium hover:bg-slate-800 transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-2"
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="mx-4 text-slate-400 text-xs font-medium uppercase tracking-wider">Or continue with</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          {/* Google Button */}
          <button
            onClick={handleGoogleLogIn}
            className="w-full flex items-center justify-center gap-3 bg-white border border-slate-300 py-3 rounded-lg font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Sign In With Google
          </button>
          
          <p className="text-center mt-8 text-sm text-slate-600">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-blue-600 font-semibold hover:text-blue-700 hover:underline transition"
            >
              Create Account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
