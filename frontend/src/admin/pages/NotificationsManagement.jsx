import React, { useState, useEffect } from "react";
import { Bell, Send, Plus, Trash2, Calendar, Megaphone, AlertCircle } from "lucide-react";
import DataTable from "../components/common/DataTable";
import StatusBadge from "../components/common/StatusBadge";
import FormModal from "../components/common/FormModal";
import { useToast } from "../components/common/ToastContext";
import adminApi from "../services/adminApi";

const NotificationsManagement = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    message: "",
    type: "announcement",
    targetAudience: "all",
  });

  const { addToast } = useToast();

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const res = await adminApi.get("/notifications");
      setNotifications(res.data);
    } catch (err) {
      addToast("Failed to fetch notifications", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      await adminApi.post("/notifications", formData);
      addToast("Notification created and sent successfully!", "success");
      setIsAddOpen(false);
      setFormData({ title: "", message: "", type: "announcement", targetAudience: "all" });
      fetchNotifications();
    } catch (err) {
      addToast("Failed to send notification", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await adminApi.delete(`/notifications/${id}`);
      addToast("Notification deleted", "success");
      fetchNotifications();
    } catch (err) {
      addToast("Failed to delete notification", "error");
    }
  };

  const columns = [
    {
      header: "Title & Message",
      cell: (row) => (
        <div>
          <p className="font-bold text-slate-900  text-sm">{row.title}</p>
          <p className="text-xs text-slate-500 line-clamp-1">{row.message}</p>
        </div>
      ),
    },
    {
      header: "Type",
      cell: (row) => <span className="text-xs font-semibold capitalize text-blue-500">{row.type}</span>,
    },
    {
      header: "Audience",
      cell: (row) => <span className="text-xs font-semibold text-slate-500 capitalize">{row.targetAudience}</span>,
    },
    {
      header: "Status",
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: "Sent Date",
      cell: (row) => <span className="text-xs text-slate-500">{new Date(row.sentAt || row.createdAt).toLocaleDateString()}</span>,
    },
    {
      header: "Actions",
      cell: (row) => (
        <button
          onClick={() => handleDelete(row._id)}
          className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg"
          title="Delete Notification"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900  tracking-tight">
            Notification & Broadcast Management
          </h1>
          <p className="text-xs text-slate-500  mt-1">
            Send platform announcements, maintenance alerts, and targeted updates.
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all self-start sm:self-auto"
        >
          <Megaphone className="w-4 h-4" /> Send Announcement
        </button>
      </div>

      {/* Table */}
      <DataTable columns={columns} data={notifications} loading={loading} />

      {/* Create Modal */}
      <FormModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Send Platform Announcement">
        <form onSubmit={handleCreate} className="space-y-4 text-xs">
          <div>
            <label htmlFor="notificationsmanagement-field-1" className="block text-slate-700  font-bold mb-1">Title</label>
            <input id="notificationsmanagement-field-1"
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Scheduled Platform Maintenance"
              required
              className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
            />
          </div>

          <div>
            <label htmlFor="notificationsmanagement-field-2" className="block text-slate-700  font-bold mb-1">Message</label>
            <textarea id="notificationsmanagement-field-2"
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Announcement description..."
              required
              className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="notificationsmanagement-field-3" className="block text-slate-700  font-bold mb-1">Type</label>
              <select id="notificationsmanagement-field-3"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              >
                <option value="announcement">Announcement</option>
                <option value="system">System</option>
                <option value="update">Update</option>
                <option value="warning">Warning</option>
                <option value="promotion">Promotion</option>
              </select>
            </div>

            <div>
              <label htmlFor="notificationsmanagement-field-4" className="block text-slate-700  font-bold mb-1">Target Audience</label>
              <select id="notificationsmanagement-field-4"
                value={formData.targetAudience}
                onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                className="w-full p-2.5 bg-slate-100  border border-slate-200  rounded-xl outline-none text-slate-900 "
              >
                <option value="all">All Users</option>
                <option value="role">By Role</option>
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
              className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500 flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> {actionLoading ? "Sending..." : "Send Announcement"}
            </button>
          </div>
        </form>
      </FormModal>
    </div>
  );
};

export default NotificationsManagement;
