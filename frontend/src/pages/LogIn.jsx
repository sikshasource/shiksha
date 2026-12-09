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
            Access your academic workspace.
          </p>
          
          <p className="text-slate-300 text-lg leading-relaxed mb-12">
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
      <div className="auth-panel w-full lg:w-[55%] flex flex-col items-center justify-center p-5 sm:p-12 relative bg-slate-50 lg:border-l border-slate-200">
        
        <div className="ui-card auth-card w-full max-w-[460px]">
          
          <div className="mb-10 text-center lg:text-left">
            {/* Mobile logo only */}
            <div className="lg:hidden flex justify-center mb-8">
              <Link to="/">
                <img src="/Images/Header_Logo.png" alt="Shiksha Source home" width="298" height="56" className="w-40 h-auto" />
              </Link>
            </div>
            
            <h1 className="text-3xl font-semibold text-slate-900 tracking-tight mb-2">
              Log in to your account
            </h1>
            <p className="text-slate-500 text-lg">
              Welcome back to Shiksha Source.
            </p>
          </div>

          {error && (
            <div role="alert" className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex items-center justify-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                </div>
                <input id="login-email" autoComplete="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none transition-colors text-slate-900 placeholder-slate-400"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">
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
                <input id="login-password" autoComplete="current-password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none transition-colors text-slate-900 placeholder-slate-400"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="ui-button w-full disabled:opacity-70 disabled:cursor-not-allowed mt-2"
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="mx-4 text-slate-500 text-xs font-medium uppercase tracking-wider">Or continue with</span>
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
    </main>
  );
}
