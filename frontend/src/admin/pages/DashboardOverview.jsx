import React, { useState, useEffect } from "react";
import {
  Users,
  FolderKanban,
  BookOpen,
  DollarSign,
  Eye,
  AlertTriangle,
  TrendingUp,
  Activity,
  UserCheck,
  CheckCircle2,
  Clock,
  RefreshCw,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import MetricCard from "../components/common/MetricCard";
import StatusBadge from "../components/common/StatusBadge";
import adminApi from "../services/adminApi";

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const DashboardOverview = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await adminApi.get("/dashboard");
      setData(res.data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      console.error("Error fetching dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
    const interval = setInterval(fetchDashboard, 15000);
    return () => clearInterval(interval);
  }, []);

  if (loading && !data) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200  rounded w-1/4"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-slate-200  rounded-2xl"></div>
          ))}
        </div>
      </div>
    );
  }

  const { metrics = {}, charts = {}, recentActivities = [], recentUsers = [] } = data || {};

  // Map monthly charts for Recharts
  const userChartData = (charts.userGrowth || []).map((item) => ({
    month: monthNames[item._id - 1] || `M${item._id}`,
    users: item.count,
  }));

  const projectChartData = (charts.projectGrowth || []).map((item) => ({
    month: monthNames[item._id - 1] || `M${item._id}`,
    projects: item.count,
  }));

  return (
    <div className="space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900  tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-xs text-slate-500  mt-1">
            Real-time platform metrics and backend analytics. Last synced: {lastUpdated}
          </p>
        </div>

        <button
          onClick={fetchDashboard}
          className="flex items-center gap-2 px-4 py-2 bg-white  border border-slate-200  text-xs font-semibold text-slate-700  rounded-xl hover:bg-slate-50 transition-colors shadow-sm self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh Stats
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <MetricCard
          title="Total Registered Users"
          value={metrics.totalUsers || 0}
          icon={Users}
          trend="up"
          trendValue={`+${metrics.newUsersWeek || 0} this week`}
          color="blue"
          subtitle={`${metrics.activeUsers || 0} active`}
        />

        <MetricCard
          title="Total Projects"
          value={metrics.totalProjects || 0}
          icon={FolderKanban}
          trend="up"
          trendValue={`${metrics.publishedProjects || 0} published`}
          color="purple"
          subtitle={`${metrics.draftProjects || 0} drafts`}
        />

        <MetricCard
          title="Total Platform Views"
          value={(metrics.totalViews || 0).toLocaleString()}
          icon={Eye}
          trend="up"
          trendValue="Verified"
          color="emerald"
          subtitle="Across projects & resources"
        />

        <MetricCard
          title="Moderation Queue"
          value={metrics.pendingModeration || 0}
          icon={AlertTriangle}
          trend={metrics.pendingModeration > 0 ? "down" : "up"}
          trendValue={metrics.pendingModeration > 0 ? "Requires Review" : "Clean"}
          color={metrics.pendingModeration > 0 ? "amber" : "blue"}
          subtitle="Pending abuse reports"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <div className="ui-card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 ">User Growth</h3>
              <p className="text-xs text-slate-500">Monthly new user registrations</p>
            </div>
            <span className="px-2.5 py-1 bg-blue-500/10 text-blue-600  font-semibold text-xs rounded-lg">
              Live Data
            </span>
          </div>

          <div className="h-64 min-w-0">
            {userChartData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={userChartData}>
                  <defs>
                    <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      borderRadius: "12px",
                      color: "#fff",
                    }}
                  />
                  <Area type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#userGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <p className="flex h-full items-center justify-center text-center text-sm text-slate-600">No user growth data yet.</p>
            )}
          </div>
        </div>

        {/* Content Growth Chart */}
        <div className="ui-card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 ">Project Submissions</h3>
              <p className="text-xs text-slate-500">Monthly projects added to database</p>
            </div>
            <span className="px-2.5 py-1 bg-purple-500/10 text-purple-600  font-semibold text-xs rounded-lg">
              Projects
            </span>
          </div>

          <div className="h-64 min-w-0">
            {projectChartData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={projectChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      borderRadius: "12px",
                      color: "#fff",
                    }}
                  />
                  <Bar dataKey="projects" fill="#a855f7" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="flex h-full items-center justify-center text-center text-sm text-slate-600">No project growth data yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Grid: Recent Activity Feed & Recent Users */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Activity Log Feed */}
        <div className="lg:col-span-2 ui-card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 ">Recent System Activity</h3>
              <p className="text-xs text-slate-500">Audit trail of administrative actions</p>
            </div>
            <Activity className="w-5 h-5 text-blue-500" />
          </div>

          <div className="space-y-4">
            {recentActivities.length === 0 ? (
              <p className="text-sm text-slate-400">No activity logs recorded yet.</p>
            ) : (
              recentActivities.map((act, idx) => (
                <div key={idx} className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 ">
                      {act.action} <span className="font-normal text-slate-500">by {act.userName}</span>
                    </p>
                    <p className="text-xs text-slate-500 truncate">{act.details}</p>
                  </div>
                  <span className="text-[11px] text-slate-400 shrink-0">
                    {new Date(act.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Registered Users */}
        <div className="ui-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-bold text-slate-900 ">Recent Users</h3>
            <UserCheck className="w-5 h-5 text-emerald-500" />
          </div>

          <div className="space-y-4">
            {recentUsers.length === 0 ? (
              <p className="text-sm text-slate-400">No recent users.</p>
            ) : (
              recentUsers.map((u) => (
                <div key={u._id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-200  text-slate-700  font-bold flex items-center justify-center text-xs">
                      {u.firstName?.[0] || u.email[0]}
                    </div>
                    <div className="truncate max-w-[120px]">
                      <p className="text-xs font-bold text-slate-900  truncate">
                        {u.firstName ? `${u.firstName} ${u.lastName || ''}`.trim() : u.email}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">{u.email}</p>
                    </div>
                  </div>

                  <StatusBadge status={u.role} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
