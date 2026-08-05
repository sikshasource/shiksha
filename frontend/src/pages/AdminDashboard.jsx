import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  const getStatistics = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:8000/api/admin/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStatistics(res.data);
      setLastUpdated(new Date().toLocaleTimeString());
      setLoading(false);
    } catch (error) {
      console.log("Dashboard fetch error:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    getStatistics();

    const interval = setInterval(getStatistics, 5000);
    return () => clearInterval(interval);
  }, []);

  /* ================= LOADING SKELETON ================= */
  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] p-6">
        <div className="animate-pulse grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-2xl"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f1f5f9]">

      {/* ================= SIDEBAR ================= */}
      <aside className="w-64 bg-[#012a4a] text-white flex flex-col p-6 space-y-8">

        <h1 className="text-2xl font-bold tracking-wide">
          ShikshaSource
        </h1>

        <nav className="space-y-2 text-sm">
          <SidebarItem label="Dashboard" active />
          <SidebarItem label="Users" />
          <SidebarItem label="Orders" />
          <SidebarItem label="Projects" />
          <SidebarItem label="Requests" />
          <SidebarItem label="Analytics" />
          <SidebarItem label="Settings" />
        </nav>

      </aside>

      {/* ================= MAIN ================= */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <header className="bg-white px-6 py-4 flex justify-between items-center border-b">

          <div>
            <h2 className="text-xl font-semibold text-[#012a4a]">
              Dashboard
            </h2>
            <p className="text-xs text-gray-500">
              Last updated: {lastUpdated}
            </p>
          </div>

          <div className="flex items-center gap-4">

            {/* Live indicator */}
            <span className="flex items-center gap-2 text-sm text-green-600">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
              Live
            </span>

            <button
              onClick={() => {
                localStorage.removeItem("token");
                window.location.href = "/admin/login";
              }}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
            >
              Logout
            </button>

          </div>
        </header>

        {/* CONTENT */}
        <main className="p-6 space-y-6">

          {/* METRICS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <MetricCard
              title="Total Users"
              value={statistics.totalUsers}
              color="blue"
            />

            <MetricCard
              title="Orders"
              value={statistics.totalOrders}
              color="purple"
            />

            <MetricCard
              title="Projects"
              value={statistics.totalProjects}
              color="orange"
            />

            <MetricCard
              title="Revenue"
              value={`₹${statistics.revenue}`}
              color="green"
            />

          </div>

          {/* SECOND ROW */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* ACTIVITY */}
            <div className="bg-white p-6 rounded-2xl shadow-sm col-span-2">
              <h3 className="text-lg font-semibold mb-4">
                Recent Activity
              </h3>

              <div className="space-y-4 text-sm text-gray-600">
                <Activity text="New user registered" />
                <Activity text="Order placed" />
                <Activity text="Project submitted" />
                <Activity text="Custom request received" />
              </div>
            </div>

            {/* QUICK STATS */}
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="text-lg font-semibold mb-4">
                Quick Stats
              </h3>

              <div className="space-y-3 text-sm">
                <p>Custom Requests: {statistics.totalCustomRequests}</p>
                <p>Conversion Rate: 12%</p>
                <p>Growth: +8.5%</p>
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
};

/* ================= COMPONENTS ================= */

const SidebarItem = ({ label, active }) => {
  return (
    <div
      className={`px-3 py-2 rounded-lg cursor-pointer transition ${
        active
          ? "bg-[#2c7da0]"
          : "hover:bg-[#013a63]"
      }`}
    >
      {label}
    </div>
  );
};

const MetricCard = ({ title, value, color }) => {
  const colors = {
    blue: "border-blue-500",
    green: "border-green-500",
    purple: "border-purple-500",
    orange: "border-orange-500",
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition border-l-4 ${colors[color]}">
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="text-2xl font-bold mt-2 text-[#012a4a]">
        {value}
      </h2>
    </div>
  );
};

const Activity = ({ text }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="w-2 h-2 bg-[#2c7da0] rounded-full"></div>
      <p>{text}</p>
    </div>
  );
};

export default AdminDashboard;