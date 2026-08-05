import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import { Mail, Lock, ArrowRight } from "lucide-react";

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

  // Normal LogIn
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter email and password");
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
      setError(err.message || "LogIn failed");
    } finally {
      setLoading(false);
    }
  };

  // Google LogIn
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
    <div className="min-h-screen flex bg-white font-sans selection:bg-blue-200 selection:text-blue-900">
      
      {/* LEFT PANEL - ENHANCED */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 items-center justify-center p-12 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600 blur-[120px] opacity-40 mix-blend-screen"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600 blur-[120px] opacity-40 mix-blend-screen"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center max-w-lg text-center animate-fadeIn">
          <Link to="/" className="mb-12 inline-block transition-transform hover:scale-105">
            <img
              src="/Images/Left_logo.png"
              alt="Shiksha Source Logo"
              className="w-48 h-auto object-contain filter drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            />
          </Link>
          <h1 className="text-4xl font-extrabold text-white mb-6 leading-tight">
            Welcome Back to <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
              Shiksha Source
            </span>
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            Log in to continue building your final year project, accessing premium resources, and securing your academic success.
          </p>
          
          <div className="mt-12 flex gap-4 text-sm text-slate-400">
            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Expert Guidance</span>
            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-indigo-500"></div> Premium Tools</span>
            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-cyan-500"></div> 24/7 Support</span>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL - ENHANCED FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative overflow-hidden bg-slate-50">
        
        {/* Subtle mobile background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-30 lg:hidden -z-10"></div>
        
        <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 z-10 animate-slideUp">
          
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">
              Sign In
            </h2>
            <p className="text-slate-500">
              Enter your details to access your account.
            </p>
          </div>

          {error && (
            <div className="mb-6 bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-sm flex items-center justify-center animate-fadeIn">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-slate-900 placeholder-slate-400 font-medium"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Password
                </label>
                <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-700 transition">
                  Forgot password?
                </a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-slate-900 placeholder-slate-400 font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-blue-200 mt-2"
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <ArrowRight className="w-5 h-5" />}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="mx-4 text-slate-400 text-sm font-medium uppercase tracking-wider">Or continue with</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          {/* Google Button */}
          <button
            onClick={handleGoogleLogIn}
            className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 py-3.5 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-[0.98] shadow-sm"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Sign In With Google
          </button>
          
          <p className="text-center mt-8 text-sm text-slate-500 font-medium">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-blue-600 font-bold hover:text-blue-700 hover:underline transition"
            >
              Create Account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
