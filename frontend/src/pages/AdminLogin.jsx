import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:8000/api/admin/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", res.data.token);
      navigate("/admin/dashboard");

    } catch (err) {
      setError("Invalid email or password");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE (Branding / Hero Section) */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-[#012a4a] to-[#2c7da0] text-white flex-col justify-center px-12">

        <h1 className="text-4xl font-bold mb-4">
          ShikshaSource Admin
        </h1>

        <p className="text-lg text-gray-200 mb-6">
          Manage users, orders, projects and analytics in one powerful dashboard.
        </p>

        <div className="space-y-3 text-sm text-gray-300">
          <p>✔ Real-time monitoring</p>
          <p>✔ Secure authentication</p>
          <p>✔ Business insights</p>
        </div>

      </div>

      {/* RIGHT SIDE (Login Form) */}
      <div className="flex flex-1 items-center justify-center bg-[#f8fafc]">

        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

          {/* Header */}
          <h2 className="text-2xl font-bold text-[#012a4a] mb-2">
            Welcome Back
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Login to your admin account
          </p>

          {/* ERROR */}
          {error && (
            <div className="bg-red-100 text-red-600 text-sm p-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleLogin} className="space-y-5">

            {/* EMAIL */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#2c7da0] outline-none"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Password
              </label>

              <div className="relative mt-1">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#2c7da0] outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2 text-xs text-gray-500"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#01497c] hover:bg-[#013a63] text-white py-2 rounded-lg font-semibold transition duration-300 flex items-center justify-center"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          {/* FOOTER */}
          <p className="text-xs text-center text-gray-400 mt-6">
            © 2026 ShikshaSource. All rights reserved.
          </p>

        </div>
      </div>
    </div>
  );
};

export default AdminLogin;