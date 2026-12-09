import React, { useState } from "react";
import { Menu, Search, Sun, Moon, Bell, LogOut, ShieldCheck, User } from "lucide-react";
import { useAdminTheme } from "../context/AdminThemeContext";
import { useAdminAuth } from "../context/AdminAuthContext";
import { useNavigate } from "react-router-dom";

const AdminHeader = ({ openMobileSidebar, openSearchModal }) => {
  const { isDark, toggleTheme } = useAdminTheme();
  const { adminUser, logoutAdmin } = useAdminAuth();
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-white  border-b border-slate-200  px-3 md:px-6 flex gap-2 items-center justify-between sticky top-0 z-30 transition-colors">
      {/* Left: Mobile Toggle & Quick Search Trigger */}
      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        <button
          type="button" aria-label="Open admin navigation"
          onClick={openMobileSidebar}
          className="lg:hidden grid place-items-center min-w-11 min-h-11 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search Button */}
        <button
          type="button" aria-label="Search platform" aria-haspopup="dialog"
          onClick={openSearchModal}
          className="flex min-w-11 min-h-11 items-center justify-center sm:justify-start gap-3 sm:px-4 py-2 bg-slate-100  hover:bg-slate-200 text-slate-500  rounded-xl text-sm font-medium transition-colors sm:w-56 md:w-72 border border-transparent "
        >
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="hidden sm:inline truncate">Search platform...</span>
          <span className="ml-auto hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-slate-200  text-slate-600  rounded">
            ⌘K
          </span>
        </button>
      </div>

      {/* Right: Status, Theme Toggle, Notifications, Profile Menu */}
      <div className="flex items-center gap-1 sm:gap-3">
        {/* Live System Pulse */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs font-semibold text-emerald-700 ">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          System Live
        </div>

        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="grid place-items-center min-w-11 min-h-11 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          title={`Switch to ${isDark ? "Light" : "Dark"} Mode`}
        >
          {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
        </button>

        {/* Notifications Icon Button */}
        <button
          onClick={() => navigate("/admin/notifications")}
          className="grid place-items-center min-w-11 min-h-11 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors relative"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blue-500"></span>
        </button>

        {/* Profile Menu Dropdown */}
        <div className="relative" onKeyDown={(event) => { if (event.key === "Escape" && profileOpen) { setProfileOpen(false); event.currentTarget.querySelector("button")?.focus(); } }}>
          <button
            type="button" aria-label="Admin account" aria-expanded={profileOpen}
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-3 p-1 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <div className="w-9 h-9 rounded-full bg-blue-600 border-2 border-white  overflow-hidden flex items-center justify-center text-white font-bold text-xs shadow-md">
              {adminUser?.avatar ? (
                <img src={adminUser.avatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                adminUser?.firstName?.[0] || adminUser?.email?.[0] || "A"
              )}
            </div>
          </button>

          {profileOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setProfileOpen(false)}
              ></div>

              <div className="absolute right-0 top-12 z-50 w-56 bg-white  border border-slate-200  rounded-2xl shadow-lg p-2 marketing-result-update">
                <div className="px-3 py-2 border-b border-slate-100 ">
                  <p className="text-sm font-bold text-slate-900  truncate">
                    {adminUser?.name || `${adminUser?.firstName || 'Admin'} ${adminUser?.lastName || ''}`.trim()}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{adminUser?.email}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-purple-500/10 text-purple-600  rounded-md border border-purple-500/20">
                    {adminUser?.role || "Admin"}
                  </span>
                </div>

                <div className="py-1">
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/admin/settings");
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700  hover:bg-slate-100 rounded-xl transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-blue-500" /> System Settings
                  </button>

                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      logoutAdmin();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-red-600  hover:bg-red-500/10 rounded-xl transition-colors mt-1"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
