import React, { useState, useEffect } from "react";
import { Plus, Edit3, Trash2, Layers, AlertCircle, ArrowUp, ArrowDown, Folder } from "lucide-react";
import FormModal from "../components/common/FormModal";
import ConfirmDialog from "../components/common/ConfirmDialog";
import StatusBadge from "../components/common/StatusBadge";
import { useToast } from "../components/common/ToastContext";
import adminApi from "../services/adminApi";

const CategoriesManagement = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editCategory, setEditCategory] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteWarning, setDeleteWarning] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    icon: "code",
    status: "active",
    topics: "",
  });

  const { addToast } = useToast();

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await adminApi.get("/categories");
      setCategories(res.data);
    } catch (err) {
      addToast("Failed to fetch categories", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const payload = {
        ...formData,
        topics: formData.topics ? formData.topics.split(",").map((t) => t.trim()) : [],
      };
      await adminApi.post("/categories", payload);
      addToast("Category created successfully!", "success");
      setIsAddOpen(false);
      setFormData({ name: "", description: "", icon: "code", status: "active", topics: "" });
      fetchCategories();
    } catch (err) {
      addToast(err.response?.data?.message || "Failed to create category", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateCategory = async (e) => {
    e.preventDefault();
    if (!editCategory) return;
    setActionLoading(true);
    try {
      const payload = {
        ...editCategory,
        topics: typeof editCategory.topics === "string"
          ? editCategory.topics.split(",").map((t) => t.trim())
          : editCategory.topics,
      };
      await adminApi.put(`/categories/${editCategory._id}`, payload);
      addToast("Category updated successfully!", "success");
      setEditCategory(null);
      fetchCategories();
    } catch (err) {
      addToast("Failed to update category", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteAttempt = async (category) => {
    setDeleteTarget(category);
    setDeleteWarning(null);
  };

  const handleDeleteConfirm = async (force = false) => {
    if (!deleteTarget) return;
    setActionLoading(true);
    try {
      await adminApi.delete(`/categories/${deleteTarget._id}?force=${force}`);
      addToast("Category deleted successfully!", "success");
      setDeleteTarget(null);
      setDeleteWarning(null);
      fetchCategories();
    } catch (err) {
      if (err.response?.data?.referenced) {
        setDeleteWarning(err.response.data.message);
      } else {
        addToast(err.response?.data?.message || "Failed to delete category", "error");
      }
    } finally {
      setActionLoading(false);
    }
  };

  const handleReorder = async (startIndex, endIndex) => {
    const list = [...categories];
    const [removed] = list.splice(startIndex, 1);
    list.splice(endIndex, 0, removed);
    setCategories(list);

    try {
      await adminApi.put("/categories/reorder", {
        orderedIds: list.map((c) => c._id),
      });
      addToast("Category order updated", "success");
    } catch (err) {
      addToast("Failed to save new category order", "error");
      fetchCategories();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900  tracking-tight">
            Category & Topic Management
          </h1>
          <p className="text-xs text-slate-500  mt-1">
            Organize platform domains, degree levels, and subject topics.
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          [1, 2, 3].map((i) => (
            <div key={i} className="h-44 bg-slate-200  rounded-2xl animate-pulse"></div>
          ))
        ) : categories.length === 0 ? (
          <div className="col-span-full p-12 text-center bg-white  border rounded-2xl text-slate-400">
            No categories defined yet.
          </div>
        ) : (
          categories.map((cat, idx) => (
            <div
              key={cat._id}
              className="bg-white  border border-slate-200  rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 font-bold border border-blue-500/20">
                      <Folder className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900  text-base leading-tight">
                        {cat.name}
                      </h3>
                      <span className="text-[11px] text-slate-400 font-mono">/{cat.slug}</span>
                    </div>
                  </div>

                  <StatusBadge status={cat.status} />
                </div>

                <p className="text-xs text-slate-500  leading-relaxed mb-4 line-clamp-2">
                  {cat.description || "No description provided."}
                </p>

                {cat.topics && cat.topics.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {cat.topics.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-md bg-slate-100  text-slate-600  text-[10px] font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100  flex items-center justify-between">
                <span className="text-xs font-bold text-blue-600 ">
                  {cat.itemCount || 0} Linked Items
                </span>

                <div className="flex items-center gap-1">
                  <button
                    disabled={idx === 0}
                    onClick={() => handleReorder(idx, idx - 1)}
                    className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                    title="Move Up"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    disabled={idx === categories.length - 1}
                    onClick={() => handleReorder(idx, idx + 1)}
                    className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                    title="Move Down"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setEditCategory(cat)}
                    className="p-1 text-slate-400 hover:text-blue-600"
                    title="Edit Category"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteAttempt(cat)}
                    className="p-1 text-slate-400 hover:text-red-600"
                    title="Delete Category"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Category Modal */}
      <FormModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Create New Category">
        <form onSubmit={handleCreateCategory} className="space-y-4 text-xs">
          <div>
            <label htmlFor="categoriesmanagement-field-1" className="block text-slate-700  font-bold mb-1">Category Name</label>
            <input id="categoriesmanagement-field-1"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Artificial Intelligence"
              required
              className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
            />
          </div>

          <div>
            <label htmlFor="categoriesmanagement-field-2" className="block text-slate-700  font-bold mb-1">Description</label>
            <textarea id="categoriesmanagement-field-2"
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Summary of this category..."
              className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
            />
          </div>

          <div>
            <label htmlFor="categoriesmanagement-field-3" className="block text-slate-700  font-bold mb-1">Topics (comma separated)</label>
            <input id="categoriesmanagement-field-3"
              type="text"
              value={formData.topics}
              onChange={(e) => setFormData({ ...formData, topics: e.target.value })}
              placeholder="Python, PyTorch, TensorFlow"
              className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
            />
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
              {actionLoading ? "Saving..." : "Create Category"}
            </button>
          </div>
        </form>
      </FormModal>

      {/* Edit Category Modal */}
      {editCategory && (
        <FormModal isOpen={!!editCategory} onClose={() => setEditCategory(null)} title="Edit Category">
          <form onSubmit={handleUpdateCategory} className="space-y-4 text-xs">
            <div>
              <label htmlFor="categoriesmanagement-field-4" className="block text-slate-700  font-bold mb-1">Category Name</label>
              <input id="categoriesmanagement-field-4"
                type="text"
                value={editCategory.name}
                onChange={(e) => setEditCategory({ ...editCategory, name: e.target.value })}
                required
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              />
            </div>

            <div>
              <label htmlFor="categoriesmanagement-field-5" className="block text-slate-700  font-bold mb-1">Description</label>
              <textarea id="categoriesmanagement-field-5"
                rows={2}
                value={editCategory.description || ""}
                onChange={(e) => setEditCategory({ ...editCategory, description: e.target.value })}
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              />
            </div>

            <div>
              <label htmlFor="categoriesmanagement-field-6" className="block text-slate-700  font-bold mb-1">Topics (comma separated)</label>
              <input id="categoriesmanagement-field-6"
                type="text"
                value={Array.isArray(editCategory.topics) ? editCategory.topics.join(", ") : editCategory.topics || ""}
                onChange={(e) => setEditCategory({ ...editCategory, topics: e.target.value })}
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 ">
              <button
                type="button"
                onClick={() => setEditCategory(null)}
                className="px-4 py-2 rounded-xl text-slate-600  font-bold hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={actionLoading}
                className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500"
              >
                {actionLoading ? "Saving..." : "Update Category"}
              </button>
            </div>
          </form>
        </FormModal>
      )}

      {/* Delete Confirmation & Reference Warning */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => {
          setDeleteTarget(null);
          setDeleteWarning(null);
        }}
        onConfirm={() => handleDeleteConfirm(!!deleteWarning)}
        title="Delete Category"
        message={
          deleteWarning
            ? `${deleteWarning} Are you sure you want to force delete it?`
            : `Are you sure you want to delete category "${deleteTarget?.name}"?`
        }
        confirmText={deleteWarning ? "Force Delete" : "Delete Category"}
        loading={actionLoading}
      />
    </div>
  );
};

export default CategoriesManagement;
