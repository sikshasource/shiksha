import { useState, useEffect } from "react";
import { Search, X, User, Folder, FileText, MessageSquare, Layers, Loader2, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Dialog from "../../components/ui/Dialog";
import adminApi from "../services/adminApi";

const GlobalSearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState({
    users: [],
    projects: [],
    resources: [],
    posts: [],
    categories: [],
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (!query || query.trim().length < 2) {
      setResults({ users: [], projects: [], resources: [], posts: [], categories: [] });
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await adminApi.get(`/search?q=${encodeURIComponent(query.trim())}`);
        setResults(res.data);
      } catch (err) {
        console.error("Search error:", err);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);


  const handleSelect = (path) => {
    onClose();
    navigate(path);
  };

  const hasResults =
    results.users.length > 0 ||
    results.projects.length > 0 ||
    results.resources.length > 0 ||
    results.posts.length > 0 ||
    results.categories.length > 0;

  return (
    <Dialog open={isOpen} onClose={onClose} aria-label="Search admin workspace" className="max-w-2xl admin-quick-search">
        {/* Input Bar */}
        <div className="flex items-center px-4 py-3 border-b border-slate-200  bg-slate-50/50 ">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="search"
            aria-label="Search admin workspace"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                onClose();
              }
            }}
            placeholder="Search users, projects, resources, categories..."
            autoFocus
            className="w-full px-3 py-1 bg-transparent text-slate-900  placeholder-slate-400 outline-none text-base font-medium"
          />
          {loading && <Loader2 className="w-5 h-5 text-blue-500 animate-spin shrink-0 mr-2" />}
          <button
            type="button" aria-label="Close search"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {!query.trim() && (
            <div className="py-8 text-center text-slate-400 text-sm">
              Type at least 2 characters to search across the entire ShikshaSource admin platform.
            </div>
          )}

          {query.trim() && !loading && !hasResults && (
            <div className="py-8 text-center text-slate-400 text-sm">
              No matching records found for "{query}".
            </div>
          )}

          {/* Users */}
          {results.users.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 px-2 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" /> Users
              </p>
              <div className="space-y-1">
                {results.users.map((u) => (
                  <button
                    key={u._id}
                    onClick={() => handleSelect(`/admin/users`)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 transition-colors text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold text-xs uppercase">
                        {u.firstName?.[0] || u.email[0]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900 ">
                          {u.name || `${u.firstName || ''} ${u.lastName || ''}`.trim() || u.email}
                        </p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {results.projects.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 px-2 flex items-center gap-1.5">
                <Folder className="w-3.5 h-3.5" /> Projects
              </p>
              <div className="space-y-1">
                {results.projects.map((p) => (
                  <button
                    key={p._id}
                    onClick={() => handleSelect(`/admin/projects`)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 transition-colors text-left group"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900 ">{p.name}</p>
                      <p className="text-xs text-slate-500">{p.category} • ₹{p.price}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Resources */}
          {results.resources.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 px-2 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> Resources
              </p>
              <div className="space-y-1">
                {results.resources.map((r) => (
                  <button
                    key={r._id}
                    onClick={() => handleSelect(`/admin/resources`)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 transition-colors text-left group"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900 ">{r.title}</p>
                      <p className="text-xs text-slate-500">{r.type} • {r.category}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Categories */}
          {results.categories.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 px-2 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" /> Categories
              </p>
              <div className="space-y-1">
                {results.categories.map((c) => (
                  <button
                    key={c._id}
                    onClick={() => handleSelect(`/admin/categories`)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 transition-colors text-left group"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900 ">{c.name}</p>
                      <p className="text-xs text-slate-500">/{c.slug}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 border-t border-slate-200  bg-slate-50  text-[11px] text-slate-400 flex items-center justify-between">
          <span>Press <kbd className="px-1.5 py-0.5 rounded bg-slate-200  text-slate-700  font-mono">ESC</kbd> to close</span>
          <span>Use <kbd className="px-1.5 py-0.5 rounded bg-slate-200  text-slate-700  font-mono">⌘K</kbd> shortcut anytime</span>
        </div>
    </Dialog>
  );
};

export default GlobalSearchModal;
