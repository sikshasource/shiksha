import React, { useState, useEffect } from "react";
import { UserPlus, Search, Edit3, Trash2, ShieldAlert, CheckCircle, Ban, Filter } from "lucide-react";
import DataTable from "../components/common/DataTable";
import StatusBadge from "../components/common/StatusBadge";
import FormModal from "../components/common/FormModal";
import ConfirmDialog from "../components/common/ConfirmDialog";
import PermissionGuard from "../components/common/PermissionGuard";
import { useToast } from "../components/common/ToastContext";
import adminApi from "../services/adminApi";

const UsersManagement = () => {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedIds, setSelectedIds] = useState([]);

  // Modals state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "user",
    status: "active",
  });

  const { addToast } = useToast();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page,
        limit: 10,
        search,
        role: roleFilter,
        status: statusFilter,
      });
      const res = await adminApi.get(`/users?${params}`);
      setUsers(res.data.users);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch (err) {
      addToast("Failed to fetch users", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, search, roleFilter, statusFilter]);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      await adminApi.post("/users", formData);
      addToast("User created successfully!", "success");
      setIsAddOpen(false);
      setFormData({ firstName: "", lastName: "", email: "", password: "", role: "user", status: "active" });
      fetchUsers();
    } catch (err) {
      addToast(err.response?.data?.message || "Failed to create user", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    if (!editUser) return;
    setActionLoading(true);
    try {
      await adminApi.put(`/users/${editUser._id}`, editUser);
      addToast("User details updated successfully!", "success");
      setEditUser(null);
      fetchUsers();
    } catch (err) {
      addToast(err.response?.data?.message || "Failed to update user", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setActionLoading(true);
    try {
      await adminApi.delete(`/users/${deleteTarget._id}`);
      addToast("User deleted successfully!", "success");
      setDeleteTarget(null);
      fetchUsers();
    } catch (err) {
      addToast(err.response?.data?.message || "Failed to delete user", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleBulkStatus = async (newStatus) => {
    try {
      await adminApi.post("/users/bulk", {
        userIds: selectedIds,
        action: "updateStatus",
        value: newStatus,
      });
      addToast(`Updated status for ${selectedIds.length} users.`, "success");
      setSelectedIds([]);
      fetchUsers();
    } catch (err) {
      addToast("Bulk action failed", "error");
    }
  };

  const columns = [
    {
      header: "User",
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-200  text-slate-700  font-bold flex items-center justify-center text-xs">
            {row.firstName?.[0] || row.email[0]}
          </div>
          <div>
            <p className="font-semibold text-slate-900 ">
              {row.name || `${row.firstName || ''} ${row.lastName || ''}`.trim() || row.email}
            </p>
            <p className="text-xs text-slate-500">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Role",
      cell: (row) => <StatusBadge status={row.role} />,
    },
    {
      header: "Status",
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: "Joined Date",
      cell: (row) => (
        <span className="text-xs text-slate-500">
          {new Date(row.createdAt).toLocaleDateString()}
        </span>
      ),
    },
    {
      header: "Actions",
      cell: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setEditUser(row)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-slate-100 transition-colors"
            title="Edit User"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <PermissionGuard permission="users.delete">
            <button
              onClick={() => setDeleteTarget(row)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-slate-100 transition-colors"
              title="Delete User"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </PermissionGuard>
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
            User Management
          </h1>
          <p className="text-xs text-slate-500  mt-1">
            Manage student accounts, role authorization, and user statuses. Total: {total}
          </p>
        </div>

        <PermissionGuard permission="users.create">
          <button
            onClick={() => setIsAddOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all self-start sm:self-auto"
          >
            <UserPlus className="w-4 h-4" /> Add New User
          </button>
        </PermissionGuard>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center gap-3 p-4 bg-white  border border-slate-200  rounded-2xl">
        <Filter className="w-4 h-4 text-slate-400" />
        <label htmlFor="usersmanagement-filter-role" className="text-xs font-bold text-slate-500 uppercase">Role:</label>
        <select id="usersmanagement-filter-role"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="text-xs bg-slate-100  border border-slate-200  rounded-lg px-3 py-1.5 text-slate-900  outline-none"
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="editor">Editor</option>
          <option value="moderator">Moderator</option>
          <option value="user">User</option>
        </select>

        <label htmlFor="usersmanagement-filter-status" className="text-xs font-bold text-slate-500 uppercase ml-2">Status:</label>
        <select id="usersmanagement-filter-status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="text-xs bg-slate-100  border border-slate-200  rounded-lg px-3 py-1.5 text-slate-900  outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Main Table */}
      <DataTable
        columns={columns}
        data={users}
        loading={loading}
        page={page}
        pages={pages}
        total={total}
        onPageChange={setPage}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search users by name or email..."
        selectedIds={selectedIds}
        onSelectAll={() =>
          setSelectedIds(selectedIds.length === users.length ? [] : users.map((u) => u._id))
        }
        onSelectRow={(id) =>
          setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
          )
        }
        bulkActions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleBulkStatus("active")}
              className="px-2 py-1 bg-emerald-500/20 text-emerald-300 rounded hover:bg-emerald-500/30 text-xs"
            >
              Activate
            </button>
            <button
              onClick={() => handleBulkStatus("suspended")}
              className="px-2 py-1 bg-red-500/20 text-red-300 rounded hover:bg-red-500/30 text-xs"
            >
              Suspend
            </button>
          </div>
        }
      />

      {/* Add User Modal */}
      <FormModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Add New User">
        <form onSubmit={handleCreateUser} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="usersmanagement-field-1" className="block text-slate-700  font-bold mb-1">First Name</label>
              <input id="usersmanagement-field-1"
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                required
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              />
            </div>
            <div>
              <label htmlFor="usersmanagement-field-2" className="block text-slate-700  font-bold mb-1">Last Name</label>
              <input id="usersmanagement-field-2"
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              />
            </div>
          </div>

          <div>
            <label htmlFor="usersmanagement-field-3" className="block text-slate-700  font-bold mb-1">Email Address</label>
            <input id="usersmanagement-field-3"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
            />
          </div>

          <div>
            <label htmlFor="usersmanagement-field-4" className="block text-slate-700  font-bold mb-1">Password</label>
            <input id="usersmanagement-field-4"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="usersmanagement-field-5" className="block text-slate-700  font-bold mb-1">Role</label>
              <select id="usersmanagement-field-5"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              >
                <option value="user">User</option>
                <option value="moderator">Moderator</option>
                <option value="editor">Editor</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div>
              <label htmlFor="usersmanagement-field-6" className="block text-slate-700  font-bold mb-1">Status</label>
              <select id="usersmanagement-field-6"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              >
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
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
              {actionLoading ? "Creating..." : "Save User"}
            </button>
          </div>
        </form>
      </FormModal>

      {/* Edit User Modal */}
      {editUser && (
        <FormModal isOpen={!!editUser} onClose={() => setEditUser(null)} title="Edit User Details">
          <form onSubmit={handleUpdateUser} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="usersmanagement-field-7" className="block text-slate-700  font-bold mb-1">First Name</label>
                <input id="usersmanagement-field-7"
                  type="text"
                  value={editUser.firstName || ""}
                  onChange={(e) => setEditUser({ ...editUser, firstName: e.target.value })}
                  className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
                />
              </div>
              <div>
                <label htmlFor="usersmanagement-field-8" className="block text-slate-700  font-bold mb-1">Last Name</label>
                <input id="usersmanagement-field-8"
                  type="text"
                  value={editUser.lastName || ""}
                  onChange={(e) => setEditUser({ ...editUser, lastName: e.target.value })}
                  className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
                />
              </div>
            </div>

            <div>
              <label htmlFor="usersmanagement-field-9" className="block text-slate-700  font-bold mb-1">Email Address</label>
              <input id="usersmanagement-field-9"
                type="email"
                value={editUser.email || ""}
                onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
                required
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="usersmanagement-field-10" className="block text-slate-700  font-bold mb-1">Role</label>
                <select id="usersmanagement-field-10"
                  value={editUser.role}
                  onChange={(e) => setEditUser({ ...editUser, role: e.target.value })}
                  className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
                >
                  <option value="user">User</option>
                  <option value="moderator">Moderator</option>
                  <option value="editor">Editor</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div>
                <label htmlFor="usersmanagement-field-11" className="block text-slate-700  font-bold mb-1">Status</label>
                <select id="usersmanagement-field-11"
                  value={editUser.status}
                  onChange={(e) => setEditUser({ ...editUser, status: e.target.value })}
                  className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
                >
                  <option value="active">Active</option>
                  <option value="suspended">Suspended</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 ">
              <button
                type="button"
                onClick={() => setEditUser(null)}
                className="px-4 py-2 rounded-xl text-slate-600  font-bold hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={actionLoading}
                className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500"
              >
                {actionLoading ? "Saving..." : "Update Changes"}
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
        title="Delete User Account"
        message={`Are you sure you want to permanently delete user "${deleteTarget?.email}"?`}
        confirmText="Delete User"
        loading={actionLoading}
      />
    </div>
  );
};

export default UsersManagement;
