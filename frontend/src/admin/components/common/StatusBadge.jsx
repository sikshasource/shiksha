import React from "react";

const StatusBadge = ({ status, type = "status" }) => {
  const getBadgeStyle = () => {
    const val = (status || "").toLowerCase();

    if (val === "active" || val === "published" || val === "approved" || val === "resolved" || val === "sent") {
      return "bg-emerald-500/10 text-emerald-600  border-emerald-500/20";
    }
    if (val === "admin") {
      return "bg-purple-500/10 text-purple-600  border-purple-500/20 font-bold";
    }
    if (val === "editor") {
      return "bg-blue-500/10 text-blue-600  border-blue-500/20 font-semibold";
    }
    if (val === "moderator") {
      return "bg-amber-500/10 text-amber-600  border-amber-500/20 font-semibold";
    }
    if (val === "user") {
      return "bg-slate-500/10 text-slate-600  border-slate-500/20";
    }
    if (val === "draft" || val === "pending" || val === "pending_review" || val === "scheduled") {
      return "bg-amber-500/10 text-amber-600  border-amber-500/20";
    }
    if (val === "suspended" || val === "rejected" || val === "inactive" || val === "reported") {
      return "bg-red-500/10 text-red-600  border-red-500/20";
    }
    return "bg-slate-500/10 text-slate-600  border-slate-500/20";
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${getBadgeStyle()}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
      {status || "N/A"}
    </span>
  );
};

export default StatusBadge;
