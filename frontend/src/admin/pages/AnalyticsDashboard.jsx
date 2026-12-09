import React, { useState, useEffect } from "react";
import { BarChart3, PieChart as PieIcon, TrendingUp, Eye, DollarSign } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import adminApi from "../services/adminApi";

const COLORS = ["#3b82f6", "#a855f7", "#10b981", "#f59e0b", "#ef4444", "#06b6d4"];

const AnalyticsDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const res = await adminApi.get("/analytics");
        setData(res.data);
      } catch (err) {
        console.error("Analytics fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) {
    return <div className="h-64 bg-slate-200  rounded-2xl animate-pulse"></div>;
  }

  const { usersByRole = [], projectsByCategory = [], topViewedProjects = [], topViewedResources = [] } = data || {};

  const rolePieData = usersByRole.map((u) => ({ name: u._id || "user", value: u.count }));
  const categoryBarData = projectsByCategory.map((c) => ({ name: c._id || "General", count: c.count }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900  tracking-tight">
          Platform Analytics & Reports
        </h1>
        <p className="text-xs text-slate-500  mt-1">
          Detailed metrics on user demographics, content distribution, and popular resources.
        </p>
      </div>

      {/* Grid Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* User Roles Pie Chart */}
        <div className="ui-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-bold text-slate-900 ">User Demographic Roles</h3>
            <PieIcon className="w-5 h-5 text-blue-500" />
          </div>

          <div className="h-64 min-w-0">
            {rolePieData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={rolePieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                    {rolePieData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="flex h-full items-center justify-center text-center text-sm text-slate-600">No user role data yet.</p>
            )}
          </div>
        </div>

        {/* Projects by Category */}
        <div className="ui-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-bold text-slate-900 ">Projects by Domain/Category</h3>
            <BarChart3 className="w-5 h-5 text-purple-500" />
          </div>

          <div className="h-64 min-w-0">
            {categoryBarData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryBarData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="flex h-full items-center justify-center text-center text-sm text-slate-600">No category data yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* Top Viewed Items Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Top Projects */}
        <div className="ui-card">
          <h3 className="text-base font-bold text-slate-900  mb-4">Most Viewed Projects</h3>
          <div className="space-y-3">
            {topViewedProjects.length === 0 ? (
              <p className="text-xs text-slate-400">No project views recorded yet.</p>
            ) : (
              topViewedProjects.map((p) => (
                <div key={p._id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 ">
                  <div className="truncate max-w-[200px]">
                    <p className="text-xs font-bold text-slate-900  truncate">{p.name}</p>
                    <p className="text-[10px] text-slate-400">{p.category}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-500">
                    <Eye className="w-3.5 h-3.5" /> {p.views || 0}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Top Resources */}
        <div className="ui-card">
          <h3 className="text-base font-bold text-slate-900  mb-4">Most Popular Resources</h3>
          <div className="space-y-3">
            {topViewedResources.length === 0 ? (
              <p className="text-xs text-slate-400">No resource views recorded yet.</p>
            ) : (
              topViewedResources.map((r) => (
                <div key={r._id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 ">
                  <div className="truncate max-w-[200px]">
                    <p className="text-xs font-bold text-slate-900  truncate">{r.title}</p>
                    <p className="text-[10px] text-slate-400">{r.type} • {r.category}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-500">
                    <Eye className="w-3.5 h-3.5" /> {r.views || 0}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
