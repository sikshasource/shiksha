import React, { useState, useEffect } from "react";
import { Plus, Search, Edit3, Trash2, Star, Eye, ExternalLink, Filter, CheckCircle, Upload } from "lucide-react";
import DataTable from "../components/common/DataTable";
import StatusBadge from "../components/common/StatusBadge";
import FormModal from "../components/common/FormModal";
import ConfirmDialog from "../components/common/ConfirmDialog";
import { useToast } from "../components/common/ToastContext";
import adminApi from "../services/adminApi";

const ProjectsManagement = () => {
  const [projects, setProjects] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    technology: "",
    domain: "Artificial Intelligence",
    degreeLevel: "B.Tech / BE",
    price: 999,
    status: "published",
    featured: false,
    category: "Artificial Intelligence",
    imageUrl: "",
    demoUrl: "",
    githubUrl: "",
  });

  const { addToast } = useToast();

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page,
        limit: 10,
        search,
        status: statusFilter,
        category: categoryFilter,
      });
      const res = await adminApi.get(`/projects?${params}`);
      setProjects(res.data.projects);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch (err) {
      addToast("Failed to fetch projects", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [page, search, statusFilter, categoryFilter]);

  const handleCreateProject = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const payload = {
        ...formData,
        images: formData.imageUrl ? [formData.imageUrl] : [],
      };
      await adminApi.post("/projects", payload);
      addToast("Project created successfully!", "success");
      setIsAddOpen(false);
      fetchProjects();
    } catch (err) {
      addToast(err.response?.data?.message || "Failed to create project", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateProject = async (e) => {
    e.preventDefault();
    if (!editProject) return;
    setActionLoading(true);
    try {
      await adminApi.put(`/projects/${editProject._id}`, editProject);
      addToast("Project updated successfully!", "success");
      setEditProject(null);
      fetchProjects();
    } catch (err) {
      addToast("Failed to update project", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggleFeatured = async (project) => {
    try {
      await adminApi.patch(`/projects/${project._id}/status`, {
        featured: !project.featured,
      });
      addToast(
        `Project ${!project.featured ? "marked as featured" : "removed from featured"}.`,
        "success"
      );
      fetchProjects();
    } catch (err) {
      addToast("Failed to toggle feature status", "error");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setActionLoading(true);
    try {
      await adminApi.delete(`/projects/${deleteTarget._id}`);
      addToast("Project deleted successfully!", "success");
      setDeleteTarget(null);
      fetchProjects();
    } catch (err) {
      addToast("Failed to delete project", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    {
      header: "Project Title",
      cell: (row) => (
        <div className="flex items-center gap-3 max-w-md">
          {row.images?.[0] ? (
            <img src={row.images[0]} alt="Thumb" className="w-12 h-10 rounded-lg object-cover border  shrink-0" />
          ) : (
            <div className="w-12 h-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold text-xs shrink-0">
              PRJ
            </div>
          )}
          <div className="truncate">
            <p className="font-bold text-slate-900  text-sm truncate">{row.name}</p>
            <p className="text-xs text-slate-500 truncate">{row.technology || row.domain || "Web"}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Category",
      cell: (row) => <span className="text-xs font-semibold text-slate-700 ">{row.category || row.domain || "General"}</span>,
    },
    {
      header: "Price",
      cell: (row) => <span className="text-xs font-bold text-emerald-600 ">₹{row.price}</span>,
    },
    {
      header: "Status",
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: "Featured",
      cell: (row) => (
        <button
          onClick={() => handleToggleFeatured(row)}
          className={`p-1.5 rounded-lg transition-colors ${
            row.featured
              ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
              : "text-slate-400 hover:text-amber-500 hover:bg-slate-100"
          }`}
          title={row.featured ? "Featured Project" : "Mark as Featured"}
        >
          <Star className={`w-4 h-4 ${row.featured ? "fill-amber-500" : ""}`} />
        </button>
      ),
    },
    {
      header: "Actions",
      cell: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setEditProject(row)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-slate-100 transition-colors"
            title="Edit Project"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteTarget(row)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-slate-100 transition-colors"
            title="Delete Project"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900  tracking-tight">
            Project Repository Management
          </h1>
          <p className="text-xs text-slate-500  mt-1">
            Create, edit, feature, and manage educational projects. Total: {total}
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add New Project
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 p-4 bg-white  border border-slate-200  rounded-2xl">
        <Filter className="w-4 h-4 text-slate-400" />
        <label htmlFor="projectsmanagement-filter-status" className="text-xs font-bold text-slate-500 uppercase">Status:</label>
        <select id="projectsmanagement-filter-status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="text-xs bg-slate-100  border border-slate-200  rounded-lg px-3 py-1.5 text-slate-900  outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="pending_review">Pending Review</option>
        </select>
      </div>

      {/* Main Table */}
      <DataTable
        columns={columns}
        data={projects}
        loading={loading}
        page={page}
        pages={pages}
        total={total}
        onPageChange={setPage}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search projects by title, tech stack..."
      />

      {/* Add Project Modal */}
      <FormModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Create New Project">
        <form onSubmit={handleCreateProject} className="space-y-4 text-xs">
          <div>
            <label htmlFor="projectsmanagement-field-1" className="block text-slate-700  font-bold mb-1">Project Title</label>
            <input id="projectsmanagement-field-1"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. AI-Powered Smart Diagnostics System"
              required
              className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
            />
          </div>

          <div>
            <label htmlFor="projectsmanagement-field-2" className="block text-slate-700  font-bold mb-1">Description</label>
            <textarea id="projectsmanagement-field-2"
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Full IEEE description..."
              className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="projectsmanagement-field-3" className="block text-slate-700  font-bold mb-1">Technology Stack</label>
              <input id="projectsmanagement-field-3"
                type="text"
                value={formData.technology}
                onChange={(e) => setFormData({ ...formData, technology: e.target.value })}
                placeholder="React, Python, PyTorch"
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              />
            </div>
            <div>
              <label htmlFor="projectsmanagement-field-4" className="block text-slate-700  font-bold mb-1">Price (₹)</label>
              <input id="projectsmanagement-field-4"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                required
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="projectsmanagement-field-5" className="block text-slate-700  font-bold mb-1">Category / Domain</label>
              <input id="projectsmanagement-field-5"
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value, domain: e.target.value })}
                placeholder="Artificial Intelligence"
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              />
            </div>
            <div>
              <label htmlFor="projectsmanagement-field-6" className="block text-slate-700  font-bold mb-1">Status</label>
              <select id="projectsmanagement-field-6"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="pending_review">Pending Review</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="projectsmanagement-field-7" className="block text-slate-700  font-bold mb-1">Image Thumbnail URL</label>
            <input id="projectsmanagement-field-7"
              type="text"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
            />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="feat"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <label htmlFor="feat" className="text-slate-700  font-bold">Mark as Featured Project</label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 ">
            <button
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="px-4 py-2 rounded-xl text-slate-600  font-bold hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={actionLoading}
              className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500"
            >
              {actionLoading ? "Saving..." : "Create Project"}
            </button>
          </div>
        </form>
      </FormModal>

      {/* Edit Project Modal */}
      {editProject && (
        <FormModal isOpen={!!editProject} onClose={() => setEditProject(null)} title="Edit Project">
          <form onSubmit={handleUpdateProject} className="space-y-4 text-xs">
            <div>
              <label htmlFor="projectsmanagement-field-8" className="block text-slate-700  font-bold mb-1">Project Title</label>
              <input id="projectsmanagement-field-8"
                type="text"
                value={editProject.name}
                onChange={(e) => setEditProject({ ...editProject, name: e.target.value })}
                required
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              />
            </div>

            <div>
              <label htmlFor="projectsmanagement-field-9" className="block text-slate-700  font-bold mb-1">Description</label>
              <textarea id="projectsmanagement-field-9"
                rows={3}
                value={editProject.description || ""}
                onChange={(e) => setEditProject({ ...editProject, description: e.target.value })}
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="projectsmanagement-field-10" className="block text-slate-700  font-bold mb-1">Technology</label>
                <input id="projectsmanagement-field-10"
                  type="text"
                  value={editProject.technology || ""}
                  onChange={(e) => setEditProject({ ...editProject, technology: e.target.value })}
                  className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
                />
              </div>
              <div>
                <label htmlFor="projectsmanagement-field-11" className="block text-slate-700  font-bold mb-1">Price (₹)</label>
                <input id="projectsmanagement-field-11"
                  type="number"
                  value={editProject.price || 0}
                  onChange={(e) => setEditProject({ ...editProject, price: Number(e.target.value) })}
                  className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="projectsmanagement-field-12" className="block text-slate-700  font-bold mb-1">Status</label>
                <select id="projectsmanagement-field-12"
                  value={editProject.status}
                  onChange={(e) => setEditProject({ ...editProject, status: e.target.value })}
                  className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="pending_review">Pending Review</option>
                </select>
              </div>

              <div>
                <label htmlFor="projectsmanagement-field-13" className="block text-slate-700  font-bold mb-1">Category</label>
                <input id="projectsmanagement-field-13"
                  type="text"
                  value={editProject.category || ""}
                  onChange={(e) => setEditProject({ ...editProject, category: e.target.value })}
                  className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 ">
              <button
                type="button"
                onClick={() => setEditProject(null)}
                className="px-4 py-2 rounded-xl text-slate-600  font-bold hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={actionLoading}
                className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500"
              >
                {actionLoading ? "Updating..." : "Save Changes"}
              </button>
            </div>
          </form>
        </FormModal>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Project"
        message={`Are you sure you want to delete project "${deleteTarget?.name}"?`}
        confirmText="Delete Project"
        loading={actionLoading}
      />
    </div>
  );
};

export default ProjectsManagement;
