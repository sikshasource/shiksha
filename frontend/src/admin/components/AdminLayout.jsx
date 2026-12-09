import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import GlobalSearchModal from "./GlobalSearchModal";
import { ToastProvider } from "./common/ToastContext";

const AdminLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    function toggleSearch(event) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      if (!searchOpen && document.querySelector("dialog[open]")) return;
      event.preventDefault();
      setSearchOpen(!searchOpen);
    }
    window.addEventListener("keydown", toggleSearch);
    return () => window.removeEventListener("keydown", toggleSearch);
  }, [searchOpen]);

  return (
    <ToastProvider>
      <div className="admin-workspace min-h-screen bg-slate-50  text-slate-900  font-sans selection:bg-blue-500 selection:text-white transition-colors">
        {/* Sidebar */}
        <AdminSidebar
          isCollapsed={isCollapsed}
          toggleCollapse={() => setIsCollapsed(!isCollapsed)}
          mobileOpen={mobileOpen}
          closeMobile={() => setMobileOpen(false)}
        />

        {/* Main Content Area */}
        <div
          className={`flex min-w-0 flex-col min-h-screen ${
            isCollapsed ? "lg:ml-20" : "lg:ml-64"
          }`}
        >
          {/* Header */}
          <AdminHeader
            openMobileSidebar={() => setMobileOpen(true)}
            openSearchModal={() => setSearchOpen(true)}
          />

          {/* Main Body */}
          <main className="flex-1 p-4 md:p-8 max-w-7xl min-w-0 w-full mx-auto">
            <Outlet />
          </main>

          {/* Admin Footer */}
          <footer className="px-6 py-4 border-t border-slate-200  text-xs text-center text-slate-500  bg-white">
            © 2026 ShikshaSource Platform • Production Administration Console
          </footer>
        </div>

        {/* Global Cmd+K Search Modal */}
        <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      </div>
    </ToastProvider>
  );
};

export default AdminLayout;
