import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  BookOpen,
  MessageSquare,
  AlertTriangle,
  Layers,
  BarChart3,
  Bell,
  Settings,
  ShieldCheck,
  History,
  ChevronLeft,
  ChevronRight,
  LogOut,
  X,
} from "lucide-react";
import { useAdminAuth } from "../context/AdminAuthContext";

const navGroups = [
  {
    title: "MAIN",
    items: [
      { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { label: "Users", path: "/admin/users", icon: Users },
      { label: "Projects", path: "/admin/projects", icon: FolderKanban },
      { label: "Categories", path: "/admin/categories", icon: Layers },
      { label: "Resources", path: "/admin/resources", icon: BookOpen },
    ],
  },
  {
    title: "COMMUNITY & MODERATION",
    items: [
      { label: "Posts / Q&A", path: "/admin/posts", icon: MessageSquare },
      { label: "Moderation Queue", path: "/admin/reports", icon: AlertTriangle, badge: "Review" },
      { label: "Notifications", path: "/admin/notifications", icon: Bell },
    ],
  },
  {
    title: "ANALYTICS & SYSTEM",
    items: [
      { label: "Analytics", path: "/admin/analytics", icon: BarChart3 },
      { label: "Settings", path: "/admin/settings", icon: Settings },
      { label: "Roles & Permissions", path: "/admin/roles", icon: ShieldCheck },
      { label: "Activity Logs", path: "/admin/activity-logs", icon: History },
    ],
  },
];

const AdminSidebar = ({ isCollapsed, toggleCollapse, mobileOpen, closeMobile }) => {
  const { adminUser, logoutAdmin } = useAdminAuth();
  const location = useLocation();

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={closeMobile}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden animate-fadeIn"
        ></div>
      )}

      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 bg-white text-slate-600 flex flex-col border-r border-slate-200 transition-transform duration-[var(--motion-dialog)] ease-[var(--motion-enter)] ${
          isCollapsed ? "w-20" : "w-64"
        } ${
          mobileOpen ? "translate-x-0" : "invisible -translate-x-full lg:visible lg:translate-x-0"
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200">
          <div className="flex items-center gap-3 overflow-hidden">
            <img src="/Fav.png" alt="" className="w-9 h-9 object-contain shrink-0" />
            {!isCollapsed && (
              <div className="truncate">
                <h1 className="font-bold text-slate-900 tracking-tight text-base leading-none">
                  ShikshaSource
                </h1>
                <span className="text-[10px] font-semibold tracking-wider text-blue-600 uppercase">
                  Admin Platform
                </span>
              </div>
            )}
          </div>

          {/* Desktop Collapse Toggle */}
          <button
            onClick={toggleCollapse}
            className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>

          {/* Mobile Close Button */}
          <button
            type="button" aria-label="Close admin navigation"
            onClick={closeMobile}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-none">
          {navGroups.map((group, idx) => (
            <div key={idx}>
              {!isCollapsed && (
                <p className="px-3 text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-2">
                  {group.title}
                </p>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={closeMobile}
                      title={isCollapsed ? item.label : undefined}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-colors duration-[var(--motion-control)] group relative ${
                        isActive
                          ? "bg-blue-50 text-blue-600 shadow-sm border border-blue-100"
                          : "text-slate-500 hover:text-blue-600 hover:bg-slate-50"
                      }`}
                    >
                      <Icon className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-110 ${isActive ? "text-blue-600" : "text-slate-400"}`} />
                      {!isCollapsed && <span className="truncate">{item.label}</span>}

                      {item.badge && !isCollapsed && (
                        <span className="ml-auto px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Admin User Footer */}
        <div className="p-3 border-t border-slate-200 bg-slate-50">
          <div className={`flex items-center gap-3 ${isCollapsed ? "justify-center" : ""}`}>
            <div className="w-9 h-9 rounded-full bg-slate-200 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center text-slate-700 font-bold text-xs">
              {adminUser?.avatar ? (
                <img src={adminUser.avatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                adminUser?.firstName?.[0] || adminUser?.email?.[0] || "A"
              )}
            </div>

            {!isCollapsed && (
              <div className="flex-1 truncate">
                <p className="text-xs font-bold text-slate-900 truncate">
                  {adminUser?.name || `${adminUser?.firstName || 'Admin'} ${adminUser?.lastName || ''}`.trim()}
                </p>
                <p className="text-[10px] text-slate-500 capitalize truncate">
                  {adminUser?.role || "Admin"}
                </p>
              </div>
            )}

            {!isCollapsed && (
              <button
                onClick={logoutAdmin}
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
