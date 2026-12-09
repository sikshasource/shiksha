import React, { useId, useState, useEffect } from "react";
import { Plus, Search, Edit3, Trash2, BookOpen, Video, FileText, Link as LinkIcon, Filter, ExternalLink } from "lucide-react";
import DataTable from "../components/common/DataTable";
import StatusBadge from "../components/common/StatusBadge";
import FormModal from "../components/common/FormModal";
import ConfirmDialog from "../components/common/ConfirmDialog";
import { useToast } from "../components/common/ToastContext";
import adminApi from "../services/adminApi";
import { sources } from "../../features/learning-hub/catalog";
import { areas } from "../../features/learning-hub/paths";

function LearningHubFields({ values, update }) {
  const field = useId();
  const inputClass = "w-full p-2.5 bg-slate-100 border border-slate-200 rounded-xl text-slate-900";
  return <fieldset className="space-y-3 rounded-xl border border-slate-200 p-3">
    <legend className="px-2 font-bold text-slate-700">Developer Resources library</legend>
    <label className="block text-slate-700 font-bold" htmlFor={field}>Reviewed reference destination</label>
    <select className={inputClass} id={field} value={values.hubReference || ""} onChange={(event) => update({ ...values, hubReference: event.target.value })}>
      <option value="">Keep in the admin catalogue only</option>
      {Object.entries(sources).map(([id, [title]]) => <option key={id} value={id}>{title}</option>)}
    </select>
    {values.hubReference && <>
      <label className="block text-slate-700 font-bold" htmlFor={`${field}-category`}>Learning Hub technology</label>
      <select className={inputClass} id={`${field}-category`} value={areas.some(({ id }) => id === values.category) ? values.category : ""} onChange={(event) => update({ ...values, category: event.target.value || "General" })}>
        <option value="">Use reference technology</option>
        {areas.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
      </select>
      <p className="text-slate-600">Published resources display the title and description publicly with this reviewed destination.</p>
    </>}
  </fieldset>;
}

const ResourcesManagement = () => {
  const [resources, setResources] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editResource, setEditResource] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    type: "article",
    description: "",
    content: "",
    url: "",
    category: "General",
    status: "published",
    thumbnail: "",
    hubReference: "",
  });

  const { addToast } = useToast();

  const fetchResources = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page,
        limit: 10,
        search,
        type: typeFilter,
      });
      const res = await adminApi.get(`/resources?${params}`);
      setResources(res.data.resources);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch (err) {
      addToast("Failed to fetch resources", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, [page, search, typeFilter]);

  const handleCreateResource = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      await adminApi.post("/resources", formData);
      addToast("Resource created successfully!", "success");
      setIsAddOpen(false);
      fetchResources();
    } catch (err) {
      addToast("Failed to create resource", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateResource = async (e) => {
    e.preventDefault();
    if (!editResource) return;
    setActionLoading(true);
    try {
      await adminApi.put(`/resources/${editResource._id}`, editResource);
      addToast("Resource updated successfully!", "success");
      setEditResource(null);
      fetchResources();
    } catch (err) {
      addToast("Failed to update resource", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setActionLoading(true);
    try {
      await adminApi.delete(`/resources/${deleteTarget._id}`);
      addToast("Resource deleted successfully!", "success");
      setDeleteTarget(null);
      fetchResources();
    } catch (err) {
      addToast("Failed to delete resource", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const getTypeIcon = (type) => {
    if (type === "video") return <Video className="w-4 h-4 text-purple-500" />;
    if (type === "pdf" || type === "doc") return <FileText className="w-4 h-4 text-red-500" />;
    if (type === "link") return <LinkIcon className="w-4 h-4 text-blue-500" />;
    return <BookOpen className="w-4 h-4 text-emerald-500" />;
  };

  const columns = [
    {
      header: "Resource Title",
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-slate-100 ">
            {getTypeIcon(row.type)}
          </div>
          <div>
            <p className="font-bold text-slate-900  text-sm">{row.title}</p>
            <p className="text-xs text-slate-500">{row.category}{row.hubReference && " · Learning Hub"}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Type",
      cell: (row) => <span className="text-xs font-semibold capitalize text-slate-700 ">{row.type}</span>,
    },
    {
      header: "Views",
      cell: (row) => <span className="text-xs font-bold text-slate-600 ">{row.views || 0}</span>,
    },
    {
      header: "Status",
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: "Actions",
      cell: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setEditResource(row)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-slate-100"
            title="Edit Resource"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteTarget(row)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-slate-100"
            title="Delete Resource"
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
            Educational Resource Management
          </h1>
          <p className="text-xs text-slate-500  mt-1">
            Manage articles, video tutorials, documentation PDFs, and learning materials.
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Resource
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 p-4 bg-white  border border-slate-200  rounded-2xl">
        <Filter className="w-4 h-4 text-slate-400" />
        <label htmlFor="resourcesmanagement-filter-resource-type" className="text-xs font-bold text-slate-500 uppercase">Resource Type:</label>
        <select id="resourcesmanagement-filter-resource-type"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="text-xs bg-slate-100  border border-slate-200  rounded-lg px-3 py-1.5 text-slate-900  outline-none"
        >
          <option value="all">All Types</option>
          <option value="article">Article</option>
          <option value="video">Video</option>
          <option value="pdf">PDF Document</option>
          <option value="tutorial">Tutorial</option>
          <option value="link">External Link</option>
        </select>
      </div>

      {/* Main Table */}
      <DataTable
        columns={columns}
        data={resources}
        loading={loading}
        page={page}
        pages={pages}
        total={total}
        onPageChange={setPage}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search resources by title or category..."
      />

      {/* Add Resource Modal */}
      <FormModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Create New Resource">
        <form onSubmit={handleCreateResource} className="space-y-4 text-xs">
          <div>
            <label htmlFor="resourcesmanagement-field-1" className="block text-slate-700  font-bold mb-1">Title</label>
            <input id="resourcesmanagement-field-1"
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. IEEE Documentation Guidelines"
              required
              className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="resourcesmanagement-field-2" className="block text-slate-700  font-bold mb-1">Type</label>
              <select id="resourcesmanagement-field-2"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              >
                <option value="article">Article</option>
                <option value="video">Video</option>
                <option value="pdf">PDF</option>
                <option value="tutorial">Tutorial</option>
                <option value="link">External Link</option>
              </select>
            </div>

            <div>
              <label htmlFor="resourcesmanagement-field-3" className="block text-slate-700  font-bold mb-1">Category</label>
              <input id="resourcesmanagement-field-3"
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              />
            </div>
          </div>

          <div>
            <label htmlFor="resourcesmanagement-field-4" className="block text-slate-700  font-bold mb-1">Description</label>
            <textarea id="resourcesmanagement-field-4"
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
            />
          </div>

          <div>
            <label htmlFor="resourcesmanagement-field-5" className="block text-slate-700  font-bold mb-1">External URL / Resource Link</label>
            <input id="resourcesmanagement-field-5"
              type="text"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              placeholder="https://..."
              className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
            />
          </div>

          <LearningHubFields values={formData} update={setFormData} />
          <div className="space-y-1">
            <label className="block font-bold text-slate-700" htmlFor="resourcesmanagement-create-status">Status</label>
            <select id="resourcesmanagement-create-status" className="block w-full rounded-xl border border-slate-200 bg-slate-100 p-2.5" value={formData.status} onChange={(event) => setFormData({ ...formData, status: event.target.value })}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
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
              {actionLoading ? "Saving..." : "Create Resource"}
            </button>
          </div>
        </form>
      </FormModal>

      {/* Edit Resource Modal */}
      {editResource && (
        <FormModal isOpen={!!editResource} onClose={() => setEditResource(null)} title="Edit Resource">
          <form onSubmit={handleUpdateResource} className="space-y-4 text-xs">
            <div>
              <label htmlFor="resourcesmanagement-field-6" className="block text-slate-700  font-bold mb-1">Title</label>
              <input id="resourcesmanagement-field-6"
                type="text"
                value={editResource.title}
                onChange={(e) => setEditResource({ ...editResource, title: e.target.value })}
                required
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="resourcesmanagement-field-7" className="block text-slate-700  font-bold mb-1">Type</label>
                <select id="resourcesmanagement-field-7"
                  value={editResource.type}
                  onChange={(e) => setEditResource({ ...editResource, type: e.target.value })}
                  className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
                >
                  <option value="article">Article</option>
                  <option value="video">Video</option>
                  <option value="pdf">PDF</option>
                  <option value="tutorial">Tutorial</option>
                  <option value="link">External Link</option>
                </select>
              </div>

              <div>
                <label htmlFor="resourcesmanagement-field-8" className="block text-slate-700  font-bold mb-1">Status</label>
                <select id="resourcesmanagement-field-8"
                  value={editResource.status}
                  onChange={(e) => setEditResource({ ...editResource, status: e.target.value })}
                  className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>

            <label className="block space-y-1 font-bold text-slate-700">Description
              <textarea rows={3} className="block w-full rounded-xl border border-slate-200 bg-slate-100 p-2.5" value={editResource.description || ""} onChange={(event) => setEditResource({ ...editResource, description: event.target.value })} />
            </label>
            <LearningHubFields values={editResource} update={setEditResource} />
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 ">
              <button
                type="button"
                onClick={() => setEditResource(null)}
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
        title="Delete Resource"
        message={`Are you sure you want to delete resource "${deleteTarget?.title}"?`}
        confirmText="Delete Resource"
        loading={actionLoading}
      />
    </div>
  );
};

export default ResourcesManagement;
