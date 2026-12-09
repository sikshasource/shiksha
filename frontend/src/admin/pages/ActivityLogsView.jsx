import React, { useState, useEffect } from "react";
import { History, Filter, Search } from "lucide-react";
import DataTable from "../components/common/DataTable";
import StatusBadge from "../components/common/StatusBadge";
import adminApi from "../services/adminApi";

const ActivityLogsView = () => {
  const [logs, setLogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [moduleFilter, setModuleFilter] = useState("all");

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({ page, limit: 15, search, module: moduleFilter });
      const res = await adminApi.get(`/activity-logs?${params}`);
      setLogs(res.data.logs);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch (err) {
      console.error("Failed to fetch logs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [page, search, moduleFilter]);

  const columns = [
    {
      header: "Timestamp",
      cell: (row) => (
        <span className="text-xs text-slate-500 font-mono">
          {new Date(row.createdAt).toLocaleString()}
        </span>
      ),
    },
    {
      header: "Admin User",
      cell: (row) => (
        <div>
          <p className="font-bold text-slate-900  text-xs">{row.userName}</p>
          <p className="text-[10px] text-slate-400">{row.userEmail}</p>
        </div>
      ),
    },
    {
      header: "Action",
      cell: (row) => <span className="font-semibold text-xs text-blue-600 ">{row.action}</span>,
    },
    {
      header: "Module",
      cell: (row) => <StatusBadge status={row.module} />,
    },
    {
      header: "Details",
      cell: (row) => <span className="text-xs text-slate-500 truncate max-w-xs">{row.details}</span>,
    },
    {
      header: "IP Address",
      cell: (row) => <span className="text-xs font-mono text-slate-400">{row.ipAddress || "127.0.0.1"}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900  tracking-tight">
          System Activity & Audit Logs
        </h1>
        <p className="text-xs text-slate-500  mt-1">
          Complete audit history of administrative changes, deletions, and updates. Total logs: {total}
        </p>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-3 p-4 bg-white  border border-slate-200  rounded-2xl">
        <Filter className="w-4 h-4 text-slate-400" />
        <label htmlFor="activitylogsview-filter-module" className="text-xs font-bold text-slate-500 uppercase">Module:</label>
        <select id="activitylogsview-filter-module"
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value)}
          className="text-xs bg-slate-100  border border-slate-200  rounded-lg px-3 py-1.5 text-slate-900  outline-none"
        >
          <option value="all">All Modules</option>
          <option value="users">Users</option>
          <option value="projects">Projects</option>
          <option value="resources">Resources</option>
          <option value="categories">Categories</option>
          <option value="posts">Posts & Community</option>
          <option value="settings">Settings</option>
          <option value="system">System</option>
        </select>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={logs}
        loading={loading}
        page={page}
        pages={pages}
        total={total}
        onPageChange={setPage}
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search audit logs..."
      />
    </div>
  );
};

export default ActivityLogsView;
