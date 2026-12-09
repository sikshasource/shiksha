import React, { useState, useEffect } from "react";
import { MessageSquare, MessageCircle, Trash2, Eye, CheckCircle, Ban, Filter } from "lucide-react";
import DataTable from "../components/common/DataTable";
import StatusBadge from "../components/common/StatusBadge";
import ConfirmDialog from "../components/common/ConfirmDialog";
import { useToast } from "../components/common/ToastContext";
import adminApi from "../services/adminApi";

const CommunityManagement = () => {
  const [tab, setTab] = useState("posts");
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const { addToast } = useToast();

  const fetchCommunityData = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({ page, limit: 10, search });
      const endpoint = tab === "posts" ? "/community/posts" : "/community/comments";
      const res = await adminApi.get(`${endpoint}?${params}`);
      setItems(tab === "posts" ? res.data.posts : res.data.comments);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch (err) {
      addToast("Failed to fetch community data", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommunityData();
  }, [tab, page, search]);

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setActionLoading(true);
    try {
      const endpoint = tab === "posts" ? `/community/posts/${deleteTarget._id}` : `/community/comments/${deleteTarget._id}`;
      await adminApi.delete(endpoint);
      addToast(`${tab === "posts" ? "Post" : "Comment"} deleted successfully.`, "success");
      setDeleteTarget(null);
      fetchCommunityData();
    } catch (err) {
      addToast("Failed to delete item", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleStatusChange = async (item, newStatus) => {
    try {
      const endpoint = tab === "posts" ? `/community/posts/${item._id}` : `/community/comments/${item._id}`;
      await adminApi.put(endpoint, { status: newStatus });
      addToast(`Status updated to ${newStatus}.`, "success");
      fetchCommunityData();
    } catch (err) {
      addToast("Failed to update status", "error");
    }
  };

  const postColumns = [
    {
      header: "Post Title",
      cell: (row) => (
        <div>
          <p className="font-bold text-slate-900  text-sm">{row.title}</p>
          <p className="text-xs text-slate-500 line-clamp-1">{row.content}</p>
        </div>
      ),
    },
    {
      header: "Author",
      cell: (row) => <span className="text-xs font-semibold text-slate-700 ">{row.authorName || "User"}</span>,
    },
    {
      header: "Category",
      cell: (row) => <span className="text-xs text-slate-500">{row.category || "General"}</span>,
    },
    {
      header: "Status",
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: "Actions",
      cell: (row) => (
        <div className="flex items-center gap-2">
          {row.status !== "published" && (
            <button
              onClick={() => handleStatusChange(row, "published")}
              className="p-1 text-emerald-600 hover:bg-emerald-500/10 rounded"
              title="Approve & Publish"
            >
              <CheckCircle className="w-4 h-4" />
            </button>
          )}
          {row.status !== "rejected" && (
            <button
              onClick={() => handleStatusChange(row, "rejected")}
              className="p-1 text-amber-600 hover:bg-amber-500/10 rounded"
              title="Reject"
            >
              <Ban className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setDeleteTarget(row)}
            className="p-1 text-red-600 hover:bg-red-500/10 rounded"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  const commentColumns = [
    {
      header: "Comment Content",
      cell: (row) => (
        <div>
          <p className="text-sm font-medium text-slate-900  leading-snug">{row.content}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">By {row.authorName}</p>
        </div>
      ),
    },
    {
      header: "Status",
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: "Date",
      cell: (row) => <span className="text-xs text-slate-500">{new Date(row.createdAt).toLocaleDateString()}</span>,
    },
    {
      header: "Actions",
      cell: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDeleteTarget(row)}
            className="p-1 text-red-600 hover:bg-red-500/10 rounded"
            title="Delete Comment"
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
      <div>
        <h1 className="text-2xl font-bold text-slate-900  tracking-tight">
          Community Posts & Moderation
        </h1>
        <p className="text-xs text-slate-500  mt-1">
          Review community discussions, Q&A threads, and comments. Total: {total}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200  pb-2">
        <button
          onClick={() => {
            setTab("posts");
            setPage(1);
          }}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
            tab === "posts"
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
              : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          <MessageSquare className="w-4 h-4" /> Community Posts
        </button>

        <button
          onClick={() => {
            setTab("comments");
            setPage(1);
          }}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
            tab === "comments"
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
              : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          <MessageCircle className="w-4 h-4" /> Comments
        </button>
      </div>

      {/* Table */}
      <DataTable
        columns={tab === "posts" ? postColumns : commentColumns}
        data={items}
        loading={loading}
        page={page}
        pages={pages}
        total={total}
        onPageChange={setPage}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder={`Search ${tab}...`}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        title={`Delete ${tab === "posts" ? "Post" : "Comment"}`}
        message="Are you sure you want to delete this community item?"
        confirmText="Delete"
        loading={actionLoading}
      />
    </div>
  );
};

export default CommunityManagement;
