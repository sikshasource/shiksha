import React from "react";
import { ChevronLeft, ChevronRight, Search, Inbox, Loader2 } from "lucide-react";

const DataTable = ({
  columns = [],
  data = [],
  loading = false,
  page = 1,
  pages = 1,
  total = 0,
  onPageChange,
  searchQuery = "",
  onSearchChange,
  searchPlaceholder = "Search...",
  filters = null,
  selectedIds = [],
  onSelectAll,
  onSelectRow,
  bulkActions = null,
  emptyMessage = "No records found.",
}) => {
  const allSelected = data.length > 0 && selectedIds.length === data.length;
  const isSomeSelected = selectedIds.length > 0 && selectedIds.length < data.length;

  return (
    <div className="ui-card admin-table overflow-hidden flex flex-col">
      {/* Top Toolbar (Search, Filters, Bulk Actions) */}
      <div className="p-4 border-b border-slate-200  flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50 ">
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-0">
          {onSearchChange && (
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="search"
                aria-label={searchPlaceholder}
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-10 pr-4 py-2 text-sm bg-white  border border-slate-200  rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900  placeholder-slate-400"
              />
            </div>
          )}
          {filters}
        </div>

        {selectedIds.length > 0 && bulkActions && (
          <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 rounded-xl text-xs font-semibold text-blue-600  animate-fadeIn">
            <span>{selectedIds.length} selected</span>
            <div className="h-4 w-px bg-blue-500/20 mx-1"></div>
            {bulkActions}
          </div>
        )}
      </div>

      {/* Table Content */}
      <div className="min-w-0 max-w-full overflow-x-auto" tabIndex={0} role="region" aria-label="Table results" aria-busy={loading}>
        <table className="w-full text-left text-sm text-slate-600 ">
          <thead className="bg-white text-slate-600 text-xs font-bold tracking-wider border-b border-slate-200 ">
            <tr>
              {onSelectAll && (
                <th className="p-4 w-10">
                  <input
                    type="checkbox"
                    aria-label="Select all rows"
                    checked={allSelected}
                    ref={(input) => {
                      if (input) input.indeterminate = isSomeSelected;
                    }}
                    onChange={onSelectAll}
                    className="w-4 h-4 text-blue-600 rounded border-slate-300  focus:ring-blue-500 "
                  />
                </th>
              )}
              {columns.map((col, idx) => (
                <th key={idx} className={`p-4 ${col.className || ""}`}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 ">
            {loading ? (
              Array.from({ length: 5 }).map((_, rIdx) => (
                <tr key={rIdx} className="motion-skeleton" aria-hidden="true">
                  {onSelectAll && <td className="p-4"><div className="w-4 h-4 bg-slate-200  rounded"></div></td>}
                  {columns.map((_, cIdx) => (
                    <td key={cIdx} className="p-4">
                      <div className="h-4 bg-slate-200  rounded w-3/4"></div>
                    </td>
                  ))}
                </tr>
              ))
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (onSelectAll ? 1 : 0)} className="p-12 text-center">
                  <div className="flex flex-col items-center justify-center text-slate-400">
                    <Inbox className="w-12 h-12 stroke-[1.5] mb-3 text-slate-300 " />
                    <p className="text-base font-semibold text-slate-700 ">{emptyMessage}</p>
                    <p className="text-xs text-slate-500 mt-1">Try broadening your search query or filters.</p>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((row, rIdx) => {
                const isSelected = selectedIds.includes(row._id || row.id);
                return (
                  <tr
                    key={row._id || row.id || rIdx}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      isSelected ? "bg-blue-500/5 " : ""
                    }`}
                  >
                    {onSelectRow && (
                      <td className="p-4">
                        <input
                          type="checkbox"
                          aria-label={`Select row ${rIdx + 1}`}
                          checked={isSelected}
                          onChange={() => onSelectRow(row._id || row.id)}
                          className="w-4 h-4 text-blue-600 rounded border-slate-300  focus:ring-blue-500 "
                        />
                      </td>
                    )}
                    {columns.map((col, cIdx) => (
                      <td key={cIdx} className={`p-4 ${col.className || ""}`}>
                        {col.cell ? col.cell(row) : row[col.accessor]}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-4 border-t border-slate-200  flex flex-wrap gap-3 items-center justify-between bg-slate-50/50  text-xs text-slate-500 ">
        <div>
          Showing <span className="font-bold text-slate-900 ">{data.length}</span> of{" "}
          <span className="font-bold text-slate-900 ">{total}</span> entries
        </div>

        {pages > 1 && (
          <div className="flex items-center gap-2">
            <button
              aria-label="Previous page"
              disabled={page <= 1}
              onClick={() => onPageChange && onPageChange(page - 1)}
              className="grid place-items-center min-h-11 min-w-11 rounded-lg border border-slate-200  hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="font-medium text-slate-700 ">
              Page {page} of {pages}
            </span>

            <button
              aria-label="Next page"
              disabled={page >= pages}
              onClick={() => onPageChange && onPageChange(page + 1)}
              className="grid place-items-center min-h-11 min-w-11 rounded-lg border border-slate-200  hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataTable;
