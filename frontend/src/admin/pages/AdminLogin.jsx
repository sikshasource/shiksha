import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, ShieldCheck, Lock, Mail, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import adminApi from "../services/adminApi";
import { useAdminAuth } from "../context/AdminAuthContext";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const expired = searchParams.get("expired");
  const { loginAdmin } = useAdminAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await adminApi.post("/login", {
        email,
        password,
      });

      loginAdmin(res.data.token, res.data.user);
      navigate("/admin/dashboard");
    } catch (err) {
      console.error("Login failed:", err);
      setError(
        err.response?.data?.message || "Invalid credentials or unauthorized admin role."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-layout min-h-screen flex bg-white  text-slate-900  font-sans selection:bg-blue-600 selection:text-white">
      {/* Left Branding Hero Section */}
      <div className="auth-aside hidden lg:flex w-1/2 bg-slate-900 p-16 flex-col justify-between border-r border-slate-800/80 relative overflow-hidden">

        <div className="relative z-10">
          <img src="/Images/Left_logo.png" alt="Shiksha Source" className="w-40 h-auto mb-12" />
          <h2 className="text-4xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Production Control Center & Platform Management.
          </h2>

          <p className="text-slate-400 text-base leading-relaxed max-w-lg mb-10">
            Access live system analytics, manage platform users, review project submissions, moderate community discussions, and configure security settings.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Role-Based Access Control (RBAC) Protection</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Real-Time Aggregated Database Analytics</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Automated Audit Activity Logging</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-300">
          © 2026 ShikshaSource Platform. Protected System.
        </div>
      </div>

      {/* Right Login Form */}
      <div className="auth-panel flex flex-1 items-center justify-center p-5 sm:p-12 bg-slate-50 ">
        <div className="ui-card auth-card w-full max-w-md space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-600  mb-6">
              <ShieldCheck className="w-4 h-4" /> Secure Admin Authentication
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900  tracking-tight">
              Sign In to Admin Panel
            </h1>
            <p className="text-sm text-slate-500  mt-2">
              Enter your authorized administrator credentials to continue.
            </p>
          </div>

          {expired && (
            <div role="status" className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs flex items-center gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 text-amber-400" />
              <span>Your previous session has expired. Please sign in again.</span>
            </div>
          )}

          {error && (
            <div role="alert" className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-700 text-xs flex items-center gap-3 animate-shake">
              <AlertCircle className="w-5 h-5 shrink-0 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            {/* EMAIL */}
            <div>
              <label htmlFor="admin-login-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700  mb-2">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400 " />
                <input id="admin-login-email" autoComplete="username"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@shikshasource.com"
                  required
                  className="w-full pl-11 pr-4 py-3 bg-slate-50  border border-slate-200  rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-slate-900  text-sm placeholder-slate-400  transition-all"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label htmlFor="admin-login-password" className="block text-xs font-bold uppercase tracking-wider text-slate-700  mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400 " />
                <input id="admin-login-password" autoComplete="current-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-11 pr-12 py-3 bg-slate-50  border border-slate-200  rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-slate-900  text-sm placeholder-slate-400  transition-all"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-0 bottom-0 grid min-w-11 place-items-center rounded-lg text-slate-500  hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* REMEMBER & HELP */}
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-slate-500  hover:text-slate-700">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-slate-200 bg-white   focus:ring-blue-500"
                />
                <span>Remember session</span>
              </label>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="ui-button w-full disabled:opacity-50"
            >
              {loading ? "Authenticating..." : "Sign In to Admin Panel"}
              {!loading && <ArrowRight className="w-5 h-5" />}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default AdminLogin;
