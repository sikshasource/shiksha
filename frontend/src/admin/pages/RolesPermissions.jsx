import React, { useState, useEffect } from "react";
import { ShieldCheck, Save, CheckSquare, Square } from "lucide-react";
import StatusBadge from "../components/common/StatusBadge";
import { useToast } from "../components/common/ToastContext";
import adminApi from "../services/adminApi";

const availablePermissions = [
  { id: "users.view", label: "View Users", category: "Users" },
  { id: "users.create", label: "Create Users", category: "Users" },
  { id: "users.edit", label: "Edit Users", category: "Users" },
  { id: "users.delete", label: "Delete Users", category: "Users" },

  { id: "projects.view", label: "View Projects", category: "Projects" },
  { id: "projects.create", label: "Create Projects", category: "Projects" },
  { id: "projects.edit", label: "Edit Projects", category: "Projects" },
  { id: "projects.publish", label: "Publish/Unpublish Projects", category: "Projects" },
  { id: "projects.delete", label: "Delete Projects", category: "Projects" },

  { id: "resources.view", label: "View Resources", category: "Resources" },
  { id: "resources.create", label: "Create Resources", category: "Resources" },
  { id: "resources.edit", label: "Edit Resources", category: "Resources" },

  { id: "posts.view", label: "View Posts & Comments", category: "Community" },
  { id: "posts.moderate", label: "Moderate & Resolve Reports", category: "Community" },
  { id: "posts.delete", label: "Delete Posts/Comments", category: "Community" },

  { id: "analytics.view", label: "View Analytics", category: "Analytics" },
  { id: "settings.view", label: "View Settings", category: "Settings" },
  { id: "settings.edit", label: "Modify Platform Settings", category: "Settings" },
  { id: "admins.manage", label: "Manage Roles & Admins", category: "Security" },
];

const RolesPermissions = () => {
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const { addToast } = useToast();

  const fetchRoles = async () => {
    try {
      setLoading(true);
      const res = await adminApi.get("/roles");
      setRoles(res.data);
      if (res.data.length > 0) {
        setSelectedRole(res.data[0]);
      }
    } catch (err) {
      addToast("Failed to load roles", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const handleTogglePermission = (permId) => {
    if (!selectedRole) return;
    const currentPerms = selectedRole.permissions || [];
    const updated = currentPerms.includes(permId)
      ? currentPerms.filter((p) => p !== permId)
      : [...currentPerms, permId];

    setSelectedRole({ ...selectedRole, permissions: updated });
  };

  const handleSaveRole = async () => {
    if (!selectedRole) return;
    setSaving(true);
    try {
      await adminApi.put(`/roles/${selectedRole.name}`, {
        permissions: selectedRole.permissions,
        description: selectedRole.description,
      });
      addToast(`Updated permissions matrix for role "${selectedRole.name}"!`, "success");
      fetchRoles();
    } catch (err) {
      addToast("Failed to update role permissions", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="h-64 bg-slate-200  rounded-2xl animate-pulse"></div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900  tracking-tight">
            Roles & Permission Matrix
          </h1>
          <p className="text-xs text-slate-500  mt-1">
            Configure Role-Based Access Control (RBAC) permissions enforced on both frontend and backend APIs.
          </p>
        </div>

        <button
          onClick={handleSaveRole}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all self-start sm:self-auto disabled:opacity-50"
        >
          <Save className="w-4 h-4" /> {saving ? "Saving..." : "Save Role Permissions"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Role Selector Sidebar */}
        <div className="space-y-2">
          {roles.map((r) => (
            <button
              key={r._id}
              onClick={() => setSelectedRole(r)}
              className={`w-full flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all ${
                selectedRole?.name === r.name
                  ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/20"
                  : "bg-white  border-slate-200  text-slate-900  hover:bg-slate-50"
              }`}
            >
              <div>
                <p className="font-bold text-sm capitalize">{r.name}</p>
                <p className="text-[11px] opacity-80 line-clamp-1">{r.description}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Permissions Checkboxes Matrix */}
        {selectedRole && (
          <div className="md:col-span-3 bg-white  border border-slate-200  rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 ">
              <div>
                <h3 className="text-lg font-bold text-slate-900  capitalize">
                  {selectedRole.name} Permissions
                </h3>
                <p className="text-xs text-slate-500">{selectedRole.description}</p>
              </div>
              <StatusBadge status={selectedRole.name} />
            </div>

            {/* Checkbox Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {availablePermissions.map((perm) => {
                const hasPerm =
                  selectedRole.permissions?.includes("all") ||
                  selectedRole.permissions?.includes(perm.id);
                return (
                  <div
                    key={perm.id}
                    onClick={() => handleTogglePermission(perm.id)}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      hasPerm
                        ? "bg-blue-500/10 border-blue-500/30 text-blue-600 "
                        : "bg-slate-50  border-slate-200  text-slate-600 "
                    }`}
                  >
                    <div className="shrink-0">
                      {hasPerm ? <CheckSquare className="w-5 h-5 text-blue-500" /> : <Square className="w-5 h-5 text-slate-400" />}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 ">{perm.label}</p>
                      <p className="text-[10px] text-slate-400">{perm.category} • {perm.id}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RolesPermissions;
