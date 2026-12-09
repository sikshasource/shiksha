import { useId } from "react";
import { X } from "lucide-react";
import Dialog from "../../../components/ui/Dialog";

export default function FormModal({ isOpen, onClose, title, children, maxWidth = "max-w-2xl" }) {
  const titleId = useId();

  return (
    <Dialog open={isOpen} onClose={onClose} aria-labelledby={titleId} className={maxWidth}>
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-6">
        <h2 id={titleId} className="text-lg font-bold text-slate-900">{title}</h2>
        <button type="button" aria-label="Close dialog" onClick={onClose} className="grid place-items-center min-w-11 min-h-11 rounded-lg text-slate-600 hover:bg-slate-200">
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </Dialog>
  );
}
