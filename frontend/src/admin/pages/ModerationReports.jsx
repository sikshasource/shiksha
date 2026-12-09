import React, { useState, useEffect } from "react";
import { AlertTriangle, CheckCircle, XCircle, UserX, Shield, Trash2, Filter } from "lucide-react";
import DataTable from "../components/common/DataTable";
import StatusBadge from "../components/common/StatusBadge";
import FormModal from "../components/common/FormModal";
import { useToast } from "../components/common/ToastContext";
import adminApi from "../services/adminApi";

const ModerationReports = () => {
  const [reports, setReports] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("pending");

  const [activeReport, setActiveReport] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const { addToast } = useToast();

  const fetchReports = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({ page, limit: 10, status: statusFilter });
      const res = await adminApi.get(`/reports?${params}`);
      setReports(res.data.reports);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch (err) {
      addToast("Failed to fetch reports", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [page, statusFilter]);

  const handleAction = async (actionType) => {
    if (!activeReport) return;
    setActionLoading(true);
    try {
      await adminApi.put(`/reports/${activeReport._id}/action`, {
        action: actionType,
      });
      addToast(`Action executed: ${actionType.replace("_", " ")}`, "success");
      setActiveReport(null);
      fetchReports();
    } catch (err) {
      addToast("Failed to execute report action", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    {
      header: "Reported Item",
      cell: (row) => (
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-500">{row.targetType}</span>
          <p className="font-semibold text-slate-900  text-sm mt-0.5">{row.targetTitle || `ID: ${row.targetId}`}</p>
        </div>
      ),
    },
    {
      header: "Reason",
      cell: (row) => <span className="text-xs font-semibold text-amber-600 ">{row.reason}</span>,
    },
    {
      header: "Reporter",
      cell: (row) => <span className="text-xs text-slate-500">{row.reporterName || "User"}</span>,
    },
    {
      header: "Status",
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: "Action",
      cell: (row) => (
        <button
          onClick={() => setActiveReport(row)}
          className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg shadow-sm"
        >
          Review & Resolve
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900  tracking-tight">
          Moderation Queue & Abuse Reports
        </h1>
        <p className="text-xs text-slate-500  mt-1">
          Review reported posts, comments, resources, and user violations. Total: {total}
        </p>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-3 p-4 bg-white  border border-slate-200  rounded-2xl">
        <Filter className="w-4 h-4 text-slate-400" />
        <label htmlFor="moderationreports-filter-status" className="text-xs font-bold text-slate-500 uppercase">Status:</label>
        <select id="moderationreports-filter-status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="text-xs bg-slate-100  border border-slate-200  rounded-lg px-3 py-1.5 text-slate-900  outline-none"
        >
          <option value="pending">Pending Queue</option>
          <option value="resolved">Resolved</option>
          <option value="dismissed">Dismissed</option>
          <option value="all">All Reports</option>
        </select>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={reports}
        loading={loading}
        page={page}
        pages={pages}
        total={total}
        onPageChange={setPage}
      />

      {/* Review Modal */}
      {activeReport && (
        <FormModal isOpen={!!activeReport} onClose={() => setActiveReport(null)} title="Review Moderation Report">
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-slate-100  rounded-xl space-y-1">
              <p className="font-bold text-slate-900  text-sm">Target: {activeReport.targetType.toUpperCase()}</p>
              <p className="text-slate-500">ID: {activeReport.targetId}</p>
              <p className="text-amber-500 font-bold">Reason: {activeReport.reason}</p>
              {activeReport.details && <p className="text-slate-400 mt-2">Details: {activeReport.details}</p>}
            </div>

            <p className="font-bold text-slate-700 ">Select Resolution Action:</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                disabled={actionLoading}
                onClick={() => handleAction("remove_content")}
                className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 font-bold flex flex-col items-center gap-1.5 hover:bg-red-500/20 transition-colors"
              >
                <Trash2 className="w-5 h-5" /> Remove Content
              </button>

              <button
                disabled={actionLoading}
                onClick={() => handleAction("suspend_user")}
                className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 font-bold flex flex-col items-center gap-1.5 hover:bg-amber-500/20 transition-colors"
              >
                <UserX className="w-5 h-5" /> Suspend User
              </button>

              <button
                disabled={actionLoading}
                onClick={() => handleAction("dismiss")}
                className="p-3 rounded-xl bg-slate-500/10 border border-slate-500/20 text-slate-400 font-bold flex flex-col items-center gap-1.5 hover:bg-slate-500/20 transition-colors"
              >
                <XCircle className="w-5 h-5" /> Dismiss Report
              </button>
            </div>
          </div>
        </FormModal>
      )}
    </div>
  );
};

export default ModerationReports;
