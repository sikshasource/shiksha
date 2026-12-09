import { useId } from "react";
import Dialog from "../../../components/ui/Dialog";
import { AlertTriangle, X, Loader2 } from "lucide-react";

const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  message = "Are you sure you want to proceed? This action cannot be undone.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  isDanger = true,
  loading = false,
}) => {
  const titleId = useId();
  const messageId = useId();

  return (
    <Dialog open={isOpen} onClose={onClose} closeOnEscape={!loading} role="alertdialog" aria-labelledby={titleId} aria-describedby={messageId} className="max-w-md">
      <div className="p-4 sm:p-6">
        <button
          type="button" aria-label="Close confirmation" disabled={loading}
          onClick={onClose}
          className="absolute top-3 right-3 grid place-items-center min-w-11 min-h-11 text-slate-600 hover:text-slate-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-start gap-3 pr-10">
          <div
            className={`p-3 rounded-xl shrink-0 ${
              isDanger
                ? "bg-red-500/10 text-red-600  border border-red-500/20"
                : "bg-amber-500/10 text-amber-600  border border-amber-500/20"
            }`}
          >
            <AlertTriangle className="w-6 h-6" />
          </div>

          <div>
            <h2 id={titleId} className="text-lg font-bold text-slate-900  leading-snug">
              {title}
            </h2>
            <p id={messageId} className="text-sm text-slate-600  mt-2 leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 mt-6 pt-4 border-t border-slate-100 ">
          <button
            type="button"
            autoFocus
            onClick={onClose}
            disabled={loading}
            className="ui-button ui-button--outline text-sm font-semibold text-slate-700  hover:bg-slate-100 transition-colors disabled:opacity-50"
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`ui-button ${isDanger ? "ui-button--danger" : ""} disabled:opacity-50`}
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {confirmText}
          </button>
        </div>
      </div>
    </Dialog>
  );
};

export default ConfirmDialog;
